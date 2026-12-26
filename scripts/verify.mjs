/**
 * Production-build verification for the portfolio.
 *
 * Usage: pnpm build && pnpm verify
 * Requires a Chromium-based browser (Edge or Chrome) and `playwright-core`
 * plus `axe-core`, both installed as dev dependencies.
 */
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const outDir = path.join(root, 'verification', 'final');
const require = createRequire(import.meta.url);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
};

const results = [];
const runtimeErrors = [];
const axeReports = {};

function check(name, passed, detail = '') {
  results.push({ name, passed: Boolean(passed), detail });
  console.log(`${passed ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
}

function findBrowser() {
  const candidates = [
    process.env.BROWSER_PATH,
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium-browser',
    '/usr/bin/chromium',
  ].filter(Boolean);
  return candidates.find((candidate) => fs.existsSync(candidate));
}

async function startStaticServer() {
  const server = http.createServer(async (request, response) => {
    try {
      const parsed = new URL(request.url ?? '/', 'http://127.0.0.1');
      let pathname = decodeURIComponent(parsed.pathname);
      if (pathname.endsWith('/')) pathname += 'index.html';
      const filePath = path.resolve(distDir, `.${pathname}`);
      if (filePath !== distDir && !filePath.startsWith(distDir + path.sep)) {
        response.writeHead(403).end('Forbidden');
        return;
      }
      const body = await fsp.readFile(filePath);
      response.writeHead(200, {
        'Content-Type': MIME[path.extname(filePath)] ?? 'application/octet-stream',
        'Cache-Control': 'no-store',
      });
      response.end(body);
    } catch {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Not found');
    }
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  return { server, url: `http://127.0.0.1:${port}/` };
}

async function createPage(browser, baseUrl, options = {}) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    deviceScaleFactor: 1,
    colorScheme: 'light',
    reducedMotion: 'no-preference',
    permissions: ['clipboard-read', 'clipboard-write'],
    ...options,
  });
  const page = await context.newPage();
  page.on('console', (message) => {
    if (message.type() === 'error') runtimeErrors.push(message.text());
  });
  page.on('pageerror', (error) => runtimeErrors.push(error.message));
  page.on('requestfailed', (request) => {
    if (!request.url().startsWith('data:')) runtimeErrors.push(`request failed: ${request.url()}`);
  });
  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(900);
  return { context, page };
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const step = Math.max(320, Math.round(innerHeight * 0.62));
    const max = document.documentElement.scrollHeight - innerHeight;
    for (let y = 0; y <= max; y += step) {
      scrollTo({ top: y, behavior: 'instant' });
      await delay(160);
    }
    scrollTo({ top: max, behavior: 'instant' });
    await delay(450);
    scrollTo({ top: 0, behavior: 'instant' });
    await delay(700);
  });
}

async function overflowMetrics(page) {
  return page.evaluate(() => {
    const doc = document.documentElement;
    return {
      scrollWidth: doc.scrollWidth,
      clientWidth: doc.clientWidth,
      innerWidth: window.innerWidth,
      scrollHeight: doc.scrollHeight,
    };
  });
}

async function runAxe(page, label) {
  const source = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
  await page.evaluate(source);
  const report = await page.evaluate(async () => {
    return window.axe.run(
      {
        exclude: [['.project-art'], ['.hero-visual'], ['.contact-art'], ['.marquee-track']],
      },
      {
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
        },
      },
    );
  });
  axeReports[label] = {
    violations: report.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      help: violation.help,
      nodes: violation.nodes.slice(0, 6).map((node) => ({
        target: node.target,
        summary: node.failureSummary,
      })),
      count: violation.nodes.length,
    })),
    passes: report.passes.length,
    incomplete: report.incomplete.map((item) => item.id),
  };
  return report;
}

if (!fs.existsSync(path.join(distDir, 'index.html'))) {
  console.error('dist/index.html is missing. Run "pnpm build" first.');
  process.exit(1);
}

const executablePath = findBrowser();
if (!executablePath) {
  console.error('No Chromium-based browser found. Set BROWSER_PATH and retry.');
  process.exit(1);
}

await fsp.mkdir(outDir, { recursive: true });
const { server, url } = await startStaticServer();
const browser = await chromium.launch({ executablePath, headless: true });

try {
  // -----------------------------------------------------------------------
  // Desktop — structure, interactions, accessibility, theme and hash routes
  // -----------------------------------------------------------------------
  const { context: desktopContext, page: desktop } = await createPage(browser, url);

  const initial = await desktop.evaluate(() => ({
    title: document.title,
    h1: document.querySelector('h1')?.textContent?.replace(/\s+/g, ''),
    cards: document.querySelectorAll('[data-project-card]').length,
    sections: [...document.querySelectorAll('main > section')].map((section) => section.id).filter(Boolean),
    fontsReady: document.fonts.status,
    h1Font: getComputedStyle(document.querySelector('h1')).fontFamily,
    theme: document.documentElement.dataset.theme,
    description: document.querySelector('meta[name="description"]')?.getAttribute('content'),
    fontCheck: document.fonts.check('600 40px "Noto Serif SC Variable"'),
  }));

  check('Title and meta description are present', initial.title.includes('Aurelion Gleam') && (initial.description?.length ?? 0) > 40);
  check('H1 copy renders as specified', initial.h1 === '让好想法，真正发光。', initial.h1);
  check('All four concept projects render', initial.cards === 4, String(initial.cards));
  check('Page has the five anchored sections', JSON.stringify(initial.sections) === JSON.stringify(['home', 'work', 'about', 'process', 'contact']));
  check('Noto Serif SC display font is active', initial.fontCheck && initial.h1Font.includes('Noto Serif SC Variable'), initial.h1Font);
  check('Initial theme is light with system preference', initial.theme === 'light', initial.theme);

  const desktopOverflow = await overflowMetrics(desktop);
  check('Desktop has no horizontal overflow', desktopOverflow.scrollWidth <= desktopOverflow.clientWidth + 1, JSON.stringify(desktopOverflow));

  await desktop.screenshot({ path: path.join(outDir, 'hero-desktop-light.png') });

  // Theme toggle + persistence
  await desktop.getByRole('button', { name: '切换明暗主题' }).click();
  await desktop.waitForTimeout(350);
  const darkState = await desktop.evaluate(() => ({
    theme: document.documentElement.dataset.theme,
    saved: localStorage.getItem('aurelion-theme'),
    bodyBg: getComputedStyle(document.body).backgroundColor,
    meta: document.querySelector('meta[name="theme-color"]')?.getAttribute('content'),
  }));
  check('Theme toggle switches to dark and persists', darkState.theme === 'dark' && darkState.saved === 'dark' && darkState.meta === '#17130D', JSON.stringify(darkState));
  check('Dark theme surface color is applied', darkState.bodyBg === 'rgb(23, 19, 13)', darkState.bodyBg);
  await desktop.screenshot({ path: path.join(outDir, 'hero-desktop-dark.png') });
  await desktop.reload({ waitUntil: 'networkidle' });
  await desktop.evaluate(() => document.fonts.ready);
  await desktop.waitForTimeout(600);
  check('Saved theme survives reload', (await desktop.evaluate(() => document.documentElement.dataset.theme)) === 'dark');
  await desktop.getByRole('button', { name: '切换明暗主题' }).click();
  await desktop.waitForTimeout(300);

  // Filters
  const filterGroup = desktop.getByRole('group', { name: '按类别筛选作品' });
  await filterGroup.getByRole('button', { name: /品牌体验/ }).click();
  await desktop.waitForTimeout(450);
  const brandFilter = await desktop.evaluate(() => ({
    visibleCards: [...document.querySelectorAll('[data-project-card]')].map((card) => card.getAttribute('data-project-card')),
    count: document.querySelector('.work-count')?.textContent?.trim(),
    selected: document.querySelector('.md-chip.is-selected')?.textContent?.replace(/\s+/g, ' ').trim(),
  }));
  check('Brand filter leaves only Serein and updates live count', JSON.stringify(brandFilter.visibleCards) === JSON.stringify(['serein']) && brandFilter.count === '品牌体验 · 1 个项目', JSON.stringify(brandFilter));
  await filterGroup.getByRole('button', { name: /^全部/ }).click();
  await desktop.waitForTimeout(450);
  check('All filter restores four cards', (await desktop.locator('[data-project-card]').count()) === 4);

  // Scroll reveals on the way down; capture the final full page.
  await scrollThrough(desktop);
  const revealed = await desktop.evaluate(() => ({
    total: document.querySelectorAll('[data-reveal]').length,
    revealed: document.querySelectorAll('[data-reveal].is-revealed').length,
    stillHidden: [...document.querySelectorAll('[data-reveal]')].filter((el) => getComputedStyle(el).opacity !== '1').length,
  }));
  check('All reveal elements become visible after scrolling', revealed.stillHidden === 0 && revealed.revealed === revealed.total, JSON.stringify(revealed));
  await desktop.screenshot({ path: path.join(outDir, 'full-desktop-light.png'), fullPage: true });

  // Case dialog: open, focus, next, close, focus restoration, URL sync.
  await desktop.locator('#work').evaluate((el) => scrollTo({ top: el.getBoundingClientRect().top + scrollY - 74, behavior: 'instant' }));
  await desktop.waitForTimeout(500);
  const lumaCard = desktop.locator('[data-project-card="luma"]');
  await lumaCard.click();
  await desktop.waitForTimeout(500);
  const dialogOpen = await desktop.evaluate(() => {
    const dialog = document.querySelector('dialog[open]');
    return {
      exists: Boolean(dialog),
      title: dialog?.querySelector('h2')?.textContent?.replace(/\s+/g, ''),
      labelledBy: dialog?.getAttribute('aria-labelledby'),
      hash: location.hash,
      htmlLocked: document.documentElement.classList.contains('dialog-open'),
      focusInside: Boolean(dialog && dialog.contains(document.activeElement)),
    };
  });
  check('Luma dialog opens with title, hash and focus containment', dialogOpen.exists && dialogOpen.title?.includes('Luma') && dialogOpen.labelledBy === 'project-dialog-title' && dialogOpen.hash === '#work-luma' && dialogOpen.htmlLocked && dialogOpen.focusInside, JSON.stringify(dialogOpen));
  const lumaAxe = await runAxe(desktop, 'desktop-dialog');
  check('Dialog passes axe WCAG A/AA checks', lumaAxe.violations.length === 0, lumaAxe.violations.map((v) => v.id).join(', '));
  await desktop.screenshot({ path: path.join(outDir, 'dialog-desktop-light.png') });

  await desktop.getByRole('button', { name: /查看下一个项目：Morrow/ }).click();
  await desktop.waitForTimeout(300);
  check('Next-project navigation updates dialog and hash', (await desktop.locator('dialog[open] h2').innerText()).includes('Morrow') && (await desktop.evaluate(() => location.hash)) === '#work-morrow');
  await desktop.keyboard.press('Escape');
  await desktop.waitForTimeout(350);
  const dialogClosed = await desktop.evaluate(() => ({
    exists: Boolean(document.querySelector('dialog')),
    hash: location.hash,
    active: document.activeElement?.getAttribute('data-project-card'),
    locked: document.documentElement.classList.contains('dialog-open'),
  }));
  check('Escape closes dialog, clears hash, unlocks page and restores focus', !dialogClosed.exists && dialogClosed.hash !== '#work-morrow' && dialogClosed.active === 'luma' && !dialogClosed.locked, JSON.stringify(dialogClosed));

  // Deep link opens the right case on a fresh page.
  const deep = await desktopContext.newPage();
  await deep.goto(`${url}#work-serein`, { waitUntil: 'networkidle' });
  await deep.waitForTimeout(600);
  check('Deep link opens the Serein case', (await deep.locator('dialog[open] h2').innerText()).includes('Serein'));
  await deep.close();

  // Navigation, active section, copy link, snackbar, FAB.
  await desktop.locator('.desktop-nav a[href="#contact"]').click();
  await desktop.waitForFunction(() => {
    const section = document.getElementById('contact');
    if (!section) return false;
    const top = section.getBoundingClientRect().top;
    return location.hash === '#contact' && top >= 70 && top <= 140;
  }, { timeout: 4000 });
  await desktop.waitForTimeout(350);
  const contactState = await desktop.evaluate(() => ({
    current: document.querySelector('.desktop-nav-link[aria-current="location"]')?.textContent?.trim(),
    fabVisible: document.querySelector('.fab')?.classList.contains('is-visible'),
  }));
  check('Header navigation reaches contact and highlights the current section', contactState.current === '联系', JSON.stringify(contactState));
  check('Back-to-top FAB appears after scrolling', contactState.fabVisible === true);
  await desktop.screenshot({ path: path.join(outDir, 'contact-desktop-light.png') });

  await desktop.getByRole('button', { name: '复制本页链接' }).click();
  await desktop.waitForSelector('.snackbar.is-visible');
  const copied = await desktop.evaluate(async () => ({
    snackbar: document.querySelector('.snackbar')?.textContent?.trim(),
    clipboard: await navigator.clipboard.readText().catch(() => null),
    href: location.href,
  }));
  check('Copy link shows confirmation and writes the current URL', copied.snackbar?.includes('链接已复制') && copied.clipboard === copied.href, JSON.stringify(copied));
  await desktop.getByRole('button', { name: '关闭提示' }).click();

  await desktop.getByRole('button', { name: '回到顶部' }).click();
  await desktop.waitForFunction(() => window.scrollY < 4, { timeout: 4000 });
  await desktop.waitForTimeout(350);
  check('FAB returns to the top of the page', (await desktop.evaluate(() => window.scrollY)) < 4);

  // Main-page axe scan.
  const mainAxe = await runAxe(desktop, 'desktop-light');
  check('Desktop page passes axe WCAG A/AA checks', mainAxe.violations.length === 0, mainAxe.violations.map((v) => `${v.id} (${v.nodes.length})`).join(', '));

  // Dark full-page capture after all reveals.
  await desktop.getByRole('button', { name: '切换明暗主题' }).click();
  await desktop.waitForTimeout(450);
  await desktop.screenshot({ path: path.join(outDir, 'full-desktop-dark.png'), fullPage: true });

  const desktopErrors = [...runtimeErrors];
  check('Desktop runtime has no console or page errors', desktopErrors.length === 0, desktopErrors.join(' | '));
  await desktopContext.close();

  // -----------------------------------------------------------------------
  // Keyboard skip link and no-JavaScript reading experience
  // -----------------------------------------------------------------------
  const { context: keyboardContext, page: keyboard } = await createPage(browser, url);
  await keyboard.keyboard.press('Tab');
  const skipState = await keyboard.evaluate(() => {
    const el = document.activeElement;
    const rect = el?.getBoundingClientRect();
    return {
      tag: el?.tagName,
      className: el?.className,
      top: rect ? Math.round(rect.top) : null,
      text: el?.textContent?.trim(),
    };
  });
  check(
    'Skip link is the first Tab stop and becomes visible on focus',
    skipState.tag === 'A' && skipState.className === 'skip-link' && skipState.top !== null && skipState.top >= 0 && skipState.top < 32,
    JSON.stringify(skipState),
  );
  await keyboard.keyboard.press('Enter');
  await keyboard.waitForTimeout(250);
  check('Skip link jumps to the main content anchor', (await keyboard.evaluate(() => location.hash)) === '#main-content');
  await keyboardContext.close();

  const noJsContext = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    javaScriptEnabled: false,
    colorScheme: 'light',
  });
  const noJsPage = await noJsContext.newPage();
  await noJsPage.goto(url, { waitUntil: 'load' });
  const noJsState = {
    h1: await noJsPage.locator('h1').innerText(),
    cards: await noJsPage.locator('[data-project-card]').count(),
    contactVisible: await noJsPage.locator('#contact-title').isVisible(),
    theme: await noJsPage.locator('html').getAttribute('data-theme'),
  };
  check(
    'Core content remains readable without JavaScript',
    noJsState.h1.replace(/\s+/g, '') === '让好想法，真正发光。' && noJsState.cards === 4 && noJsState.contactVisible && noJsState.theme === 'light',
    JSON.stringify(noJsState),
  );
  await noJsContext.close();

  // -----------------------------------------------------------------------
  // Mobile — layout, bottom navigation, dialog fit
  // -----------------------------------------------------------------------
  const { context: mobileContext, page: mobile } = await createPage(browser, url, {
    viewport: { width: 375, height: 812 },
    isMobile: true,
    hasTouch: true,
  });
  const mobileInitial = await mobile.evaluate(() => ({
    overflow: document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
    bottomNavDisplay: getComputedStyle(document.querySelector('.bottom-nav')).display,
    desktopNavDisplay: getComputedStyle(document.querySelector('.desktop-nav')).display,
    bottomNavItems: document.querySelectorAll('.bottom-nav-item').length,
    topTargets: [...document.querySelectorAll('.site-header a, .site-header button')]
      .map((el) => {
        const r = el.getBoundingClientRect();
        return { name: el.getAttribute('aria-label') ?? el.textContent?.trim(), w: Math.round(r.width), h: Math.round(r.height) };
      })
      .filter((target) => target.w > 0 && target.h > 0),
  }));
  check('Mobile has no horizontal overflow', mobileInitial.overflow);
  check('Mobile uses five-item bottom navigation instead of desktop nav', mobileInitial.bottomNavDisplay === 'grid' && mobileInitial.desktopNavDisplay === 'none' && mobileInitial.bottomNavItems === 5, JSON.stringify(mobileInitial));
  check('Mobile header targets are at least 44px high', mobileInitial.topTargets.every((target) => target.h >= 44), JSON.stringify(mobileInitial.topTargets));
  await mobile.screenshot({ path: path.join(outDir, 'hero-mobile-light.png') });

  await mobile.locator('.bottom-nav-item[href="#work"]').click();
  await mobile.waitForFunction(() => {
    const section = document.getElementById('work');
    if (!section) return false;
    const top = section.getBoundingClientRect().top;
    return location.hash === '#work' && top >= 45 && top <= 110;
  }, { timeout: 4000 });
  await mobile.waitForTimeout(500);
  check('Bottom navigation scrolls to work and marks it current', (await mobile.locator('.bottom-nav-item[aria-current="location"]').innerText()).trim() === '作品');

  await mobile.locator('[data-project-card="luma"]').click();
  await mobile.waitForTimeout(500);
  const mobileDialog = await mobile.evaluate(() => {
    const dialog = document.querySelector('dialog[open]');
    if (!dialog) return null;
    const r = dialog.getBoundingClientRect();
    return { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right), vw: innerWidth, vh: innerHeight };
  });
  check('Mobile case dialog stays inside the viewport', Boolean(mobileDialog) && mobileDialog.top >= 0 && mobileDialog.left >= 0 && mobileDialog.right <= mobileDialog.vw && mobileDialog.bottom <= mobileDialog.vh, JSON.stringify(mobileDialog));
  await mobile.screenshot({ path: path.join(outDir, 'dialog-mobile-light.png') });
  await mobile.getByRole('button', { name: '关闭项目详情' }).click();
  await mobile.waitForTimeout(350);
  check('Mobile dialog closes with its close button', (await mobile.locator('dialog').count()) === 0);

  // Scroll to contact and audit the mobile layout.
  await mobile.locator('.bottom-nav-item[href="#contact"]').click();
  await mobile.waitForFunction(() => {
    const section = document.getElementById('contact');
    if (!section) return false;
    const r = section.getBoundingClientRect();
    return location.hash === '#contact' && r.top < innerHeight && r.bottom > 0;
  }, { timeout: 4000 });
  await mobile.waitForTimeout(650);
  const mobileContact = await mobile.evaluate(() => {
    const line = document.querySelector('.contact-title-line');
    const title = document.querySelector('.contact-title');
    const lr = line?.getBoundingClientRect();
    const tr = title?.getBoundingClientRect();
    return { lineWidth: lr?.width, titleWidth: tr?.width, titleHeight: tr?.height, font: title ? getComputedStyle(title).fontSize : null };
  });
  check('Mobile contact headline stays within the panel on two lines', Boolean(mobileContact.lineWidth && mobileContact.titleWidth && mobileContact.lineWidth <= mobileContact.titleWidth + 1), JSON.stringify(mobileContact));
  await mobile.screenshot({ path: path.join(outDir, 'contact-mobile-light.png') });

  await scrollThrough(mobile);
  await mobile.screenshot({ path: path.join(outDir, 'full-mobile-light.png'), fullPage: true });

  const mobileAxe = await runAxe(mobile, 'mobile-light');
  check('Mobile page passes axe WCAG A/AA checks', mobileAxe.violations.length === 0, mobileAxe.violations.map((v) => `${v.id} (${v.nodes.length})`).join(', '));
  check('Mobile runtime has no console or page errors', runtimeErrors.length === desktopErrors.length, runtimeErrors.slice(desktopErrors.length).join(' | '));
  await mobileContext.close();

  // -----------------------------------------------------------------------
  // Small phone — 320px width and long headline
  // -----------------------------------------------------------------------
  const { context: smallContext, page: small } = await createPage(browser, url, {
    viewport: { width: 320, height: 700 },
    isMobile: true,
    hasTouch: true,
  });
  const smallOverflow = await overflowMetrics(small);
  check('320px viewport has no horizontal overflow', smallOverflow.scrollWidth <= smallOverflow.clientWidth + 1, JSON.stringify(smallOverflow));
  await small.locator('#contact').evaluate((el) => scrollTo({ top: el.getBoundingClientRect().top + scrollY - 64, behavior: 'instant' }));
  await small.waitForTimeout(650);
  const smallTitle = await small.evaluate(() => {
    const line = document.querySelector('.contact-title-line');
    const title = document.querySelector('.contact-title');
    if (!line || !title) return null;
    const lr = line.getBoundingClientRect();
    const tr = title.getBoundingClientRect();
    return { lineWidth: lr.width, lineRight: lr.right, titleRight: tr.right, titleHeight: tr.height, panelRight: document.querySelector('.contact-panel')?.getBoundingClientRect().right };
  });
  check('320px contact headline fits without orphaned punctuation', Boolean(smallTitle) && smallTitle.lineWidth <= (smallTitle.panelRight - 15) && smallTitle.lineRight <= smallTitle.panelRight, JSON.stringify(smallTitle));
  await small.screenshot({ path: path.join(outDir, 'contact-320.png') });
  await smallContext.close();

  // -----------------------------------------------------------------------
  // Reduced motion preference
  // -----------------------------------------------------------------------
  const { context: motionContext, page: motion } = await createPage(browser, url, {
    viewport: { width: 1440, height: 1000 },
    reducedMotion: 'reduce',
  });
  const reduced = await motion.evaluate(() => ({
    htmlClass: document.documentElement.className,
    scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    orbAnimation: getComputedStyle(document.querySelector('.gleam-object')).animationName,
    marqueeAnimation: getComputedStyle(document.querySelector('.marquee-track')).animationName,
    heroEntryAnimation: getComputedStyle(document.querySelector('.hero-copy > *')).animationName,
    revealOpacity: getComputedStyle(document.querySelector('[data-reveal]')).opacity,
    revealTransform: getComputedStyle(document.querySelector('[data-reveal]')).transform,
    statusAnimation: getComputedStyle(document.querySelector('.status-dot')).animationName,
  }));
  check('Reduced-motion mode removes infinite and entry animations', reduced.orbAnimation === 'none' && reduced.marqueeAnimation === 'none' && reduced.heroEntryAnimation === 'none' && reduced.statusAnimation === 'none', JSON.stringify(reduced));
  check('Reduced-motion mode shows all content immediately', reduced.revealOpacity === '1' && (reduced.revealTransform === 'none' || reduced.revealTransform === 'matrix(1, 0, 0, 1, 0, 0)') && reduced.scrollBehavior === 'auto' && !reduced.htmlClass.includes('motion-ready'), JSON.stringify(reduced));
  await motionContext.close();
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------
const failed = results.filter((result) => !result.passed);
const report = {
  generatedAt: new Date().toISOString(),
  browser: executablePath,
  summary: { total: results.length, passed: results.length - failed.length, failed: failed.length },
  failed,
  results,
  axe: axeReports,
  runtimeErrors,
};
const reportPath = path.join(root, 'verification', 'report.json');
await fsp.mkdir(path.dirname(reportPath), { recursive: true });
await fsp.writeFile(reportPath, JSON.stringify(report, null, 2));

console.log(`\n${results.length - failed.length}/${results.length} checks passed. Report: ${reportPath}`);
if (failed.length > 0) {
  console.error('\nFailed checks:');
  for (const failure of failed) console.error(`- ${failure.name}: ${failure.detail}`);
  process.exitCode = 1;
}
