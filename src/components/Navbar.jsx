import { useState } from 'react';

const NAV_LINKS = [
  { label: 'About', href: '#portal-hub' },
  { label: 'Skills', href: '#portal-hub' },
  { label: 'Education', href: '#portal-hub' },
  { label: 'Projects', href: '#portal-hub' },
  { label: 'Contact', href: '#portal-hub' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    const hub = document.getElementById('portal-hub');
    if (hub) {
      hub.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="absolute top-4 left-0 right-0 z-40 px-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="mx-auto max-w-5xl flex items-center justify-between px-5 sm:px-6 py-3 backdrop-blur-md bg-zinc-900/50 border border-white/10 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
      >
        <a
          href="#"
          className="font-display text-sm sm:text-base font-bold tracking-[0.18em] uppercase text-white transition-colors hover:text-indigo-300"
        >
          ASTHA
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={handleNavClick}
                className="text-sm font-medium text-zinc-300 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="md:hidden inline-flex items-center justify-center rounded-full p-1.5 text-zinc-200 transition-colors hover:bg-white/10 hover:text-white"
        >
          {menuOpen ? (
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden mx-auto max-w-5xl mt-2 rounded-2xl backdrop-blur-md bg-zinc-900/90 border border-white/10 p-3 shadow-[0_12px_40px_rgba(0,0,0,0.6)]">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={handleNavClick}
                  className="block rounded-xl px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
