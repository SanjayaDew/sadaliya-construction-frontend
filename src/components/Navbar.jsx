import { useEffect, useState } from 'react';
import logo from '../assets/Images/logo.png';

const navigationLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Projects', href: '/projects' },
];

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close the mobile menu when the user presses Escape.
  useEffect(() => {
    function handleEscapeKey(event) {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    }

    window.addEventListener('keydown', handleEscapeKey);

    return () => {
      window.removeEventListener('keydown', handleEscapeKey);
    };
  }, []);

  // Close the mobile menu after selecting a navigation link.
  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <header className="absolute top-0 left-0 z-50 w-full px-4 pt-5 sm:px-6 sm:pt-7">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-[1240px] items-center justify-between rounded-2xl bg-white px-5 py-3 shadow-lg shadow-black/10 sm:px-7 lg:px-8"
      >
        {/* Company Logo */}
        <a
          href="/#hero"
          onClick={closeMobileMenu}
          aria-label="SadaLiya Construction home"
          className="focus-visible:outline-brand-orange shrink-0 rounded-md transition-opacity duration-200 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <img
            src={logo}
            alt="SadaLiya Construction"
            className="h-12 w-auto object-contain sm:h-14 lg:h-16"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex xl:gap-10">
          {navigationLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="group text-brand-dark hover:text-brand-orange focus-visible:outline-brand-orange relative rounded-sm py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 xl:text-base"
            >
              {link.name}

              {/* Orange hover underline */}
              <span className="bg-brand-orange absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Desktop Contact Button */}
        <div className="hidden lg:block">
          <a
            href="/contact"
            className="bg-brand-orange hover:bg-brand-dark focus-visible:outline-brand-orange inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 xl:px-7 xl:text-base"
          >
            Get a Quote
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((current) => !current)}
          aria-label={
            mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
          }
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          className="text-brand-dark hover:text-brand-orange focus-visible:outline-brand-orange flex h-11 w-11 items-center justify-center rounded-lg transition-colors duration-200 hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden"
        >
          {mobileMenuOpen ? (
            // Close icon
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <path d="m18 6-12 12" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            // Hamburger icon
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="mx-auto mt-3 max-w-[1240px] rounded-2xl border border-black/5 bg-white p-5 shadow-xl lg:hidden"
        >
          <div className="flex flex-col">
            {navigationLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMobileMenu}
                className="text-brand-dark hover:text-brand-orange focus-visible:outline-brand-orange rounded-lg px-3 py-3 text-base font-medium transition-colors duration-200 hover:bg-orange-50 focus-visible:outline-2"
              >
                {link.name}
              </a>
            ))}

            <div className="my-3 border-t border-gray-100" />

            <a
              href="/contact"
              onClick={closeMobileMenu}
              className="bg-brand-orange hover:bg-brand-dark focus-visible:outline-brand-orange inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-center text-base font-semibold text-white transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Get a Quote
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
