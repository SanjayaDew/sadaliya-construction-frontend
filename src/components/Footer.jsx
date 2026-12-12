import logo from '../assets/Images/logo.png';

import {
  FaInstagram,
  FaFacebookF,
  FaTiktok,
  FaWhatsapp,
} from 'react-icons/fa6';

// Footer navigation
const navigationLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Projects', href: '/projects' },
  { name: 'Contact', href: '/contact' },
];

// Social media links
const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/',
    icon: FaInstagram,
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/',
    icon: FaFacebookF,
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/',
    icon: FaTiktok,
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/',
    icon: FaWhatsapp,
  },
];

function Footer() {
  return (
    <footer
      className="relative z-10 -mt-10 bg-white pt-[70px] pb-8 sm:pt-16 lg:-mt-[55px] lg:pt-[76px] lg:pb-10"
      style={{
        clipPath: 'polygon(0 55px, 61% 0, 100% 0, 100% 100%, 0 100%)',
      }}
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[220px_1fr_300px] lg:gap-6">
          {/* Company Logo */}
          <div className="flex justify-center lg:justify-start">
            <a
              href="/#hero"
              aria-label="SadaLiya Construction home"
              className="focus-visible:outline-brand-orange rounded-md transition-opacity duration-300 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <img
                src={logo}
                alt="SadaLiya Construction"
                className="h-20 w-auto object-contain"
              />
            </a>
          </div>

          {/* Footer Navigation */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
              {navigationLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group text-brand-dark hover:text-brand-orange focus-visible:outline-brand-orange relative rounded-sm py-2 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-base"
                  >
                    {link.name}

                    {/* Hover Underline */}
                    <span className="bg-brand-orange absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Media */}
          <div className="flex flex-col items-center gap-3 lg:items-end">
            <h3 className="text-brand-orange text-lg font-semibold sm:text-xl">
              Get In Touch
            </h3>

            <div className="flex items-center gap-3 sm:gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit our ${social.name} page`}
                    title={social.name}
                    className="border-brand-orange text-brand-orange hover:bg-brand-orange focus-visible:outline-brand-orange flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 hover:-translate-y-1 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 sm:h-14 sm:w-14"
                  >
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-gray-100 pt-6 text-center">
          <p className="text-brand-dark text-xs sm:text-sm">
            © {new Date().getFullYear()} SadaLiya Construction. All Rights
            Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
