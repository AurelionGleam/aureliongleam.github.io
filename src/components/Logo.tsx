interface LogoProps {
  className?: string;
}

export function Logo({ className = '' }: LogoProps) {
  return (
    <span className={`logo ${className}`.trim()}>
      <span className="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 40 40" focusable="false">
          <path
            d="M20 3.6c1.8 9 7.4 14.6 16.4 16.4-9 1.8-14.6 7.4-16.4 16.4C18.2 27.4 12.6 21.8 3.6 20 12.6 18.2 18.2 12.6 20 3.6Z"
            fill="currentColor"
          />
          <circle cx="31.5" cy="8.5" r="2.2" fill="currentColor" opacity=".55" />
        </svg>
      </span>
      <span className="logo-type">
        Aurelion<span className="logo-dot">.</span>
      </span>
    </span>
  );
}
