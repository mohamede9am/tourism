/** The working mark: the sun behind a stepped pyramid, the drawing the site's loader builds. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="17.5" r="12.5" fill="#ffb765" />
      <path d="M17 13h6v4.6h-6zM13 19h14v4.6H13zM9 25h22v4.6H9zM5 31h30v4.6H5z" fill="currentColor" />
    </svg>
  );
}

export function Logo({ name }: { name: string }) {
  return (
    <span className="logo">
      <LogoMark className="logo-mark" />
      <span>{name}</span>
    </span>
  );
}
