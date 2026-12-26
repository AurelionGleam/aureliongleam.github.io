import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import App from './App';
import { projects } from './data/content';

describe('Aurelion Gleam portfolio', () => {
  it('renders the main landmarks and all four concept projects', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: '让好想法，真正发光。' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getAllByRole('navigation').length).toBeGreaterThanOrEqual(2);

    for (const project of projects) {
      expect(
        screen.getByRole('link', {
          name: new RegExp(`${project.title} ${project.cn}`),
        }),
      ).toBeInTheDocument();
    }
    expect(screen.getAllByText('概念项目')).toHaveLength(4);
  });

  it('filters projects by category and reports the result count', async () => {
    const user = userEvent.setup();
    render(<App />);

    const filterGroup = screen.getByRole('group', { name: '按类别筛选作品' });
    const brand = within(filterGroup).getByRole('button', { name: /品牌体验/ });
    await user.click(brand);

    expect(brand).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('link', { name: /Serein 晚晴/ })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Luma 流光/ })).not.toBeInTheDocument();
    expect(screen.getByText('品牌体验 · 1 个项目')).toBeInTheDocument();

    await user.click(within(filterGroup).getByRole('button', { name: /全部/ }));
    expect(screen.getByText('全部 · 4 个项目')).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /打开概念项目：/ })).toHaveLength(4);
  });

  it('opens a case dialog, moves to the next project and restores focus on close', async () => {
    const user = userEvent.setup();
    render(<App />);

    const lumaCard = screen.getByRole('link', { name: /Luma 流光/ });
    await user.click(lumaCard);

    const dialog = await screen.findByRole('dialog');
    expect(dialog).toHaveAttribute('open');
    expect(within(dialog).getByRole('heading', { level: 2 })).toHaveTextContent('Luma');
    expect(window.location.hash).toBe('#work-luma');
    expect(document.documentElement).toHaveClass('dialog-open');

    await user.click(within(dialog).getByRole('button', { name: /查看下一个项目：Morrow/ }));
    expect(within(dialog).getByRole('heading', { level: 2 })).toHaveTextContent('Morrow');
    expect(window.location.hash).toBe('#work-morrow');

    await user.click(within(dialog).getByRole('button', { name: '关闭项目详情' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(window.location.hash).not.toContain('work-');
    expect(document.documentElement).not.toHaveClass('dialog-open');

    await waitFor(() => expect(lumaCard).toHaveFocus());
  });

  it('opens a deep-linked project from the URL hash after mount', async () => {
    window.history.replaceState(null, '', '/#work-atlas');
    render(<App />);

    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByRole('heading', { level: 2 })).toHaveTextContent('Atlas');
    expect(dialog).toHaveAttribute('open');
  });

  it('toggles and persists the light/dark theme', async () => {
    const user = userEvent.setup();
    render(<App />);

    const toggle = screen.getByRole('button', { name: '切换明暗主题' });
    expect(document.documentElement.dataset.theme).toBe('light');

    await user.click(toggle);
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('aurelion-theme')).toBe('dark');

    await user.click(toggle);
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem('aurelion-theme')).toBe('light');
  });

  it('copies the page URL and confirms with a snackbar', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    Object.defineProperty(window, 'isSecureContext', {
      configurable: true,
      value: true,
    });

    render(<App />);
    await user.click(screen.getByRole('button', { name: '复制本页链接' }));

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('链接已复制'));
    expect(writeText).toHaveBeenCalledWith(window.location.href);
  });

  it('shows a readable fallback when clipboard access fails', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockRejectedValue(new Error('Permission denied'));
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    Object.defineProperty(window, 'isSecureContext', {
      configurable: true,
      value: true,
    });

    render(<App />);
    await user.click(screen.getByRole('button', { name: '复制本页链接' }));

    await waitFor(() =>
      expect(screen.getByRole('status')).toHaveTextContent('复制失败，请从浏览器地址栏复制网址'),
    );
  });
});
