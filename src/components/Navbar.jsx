import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const links = [
  ['About', 'about'],
  ['Properties', 'properties'],
  ['Listings', 'listings'],
  ['Services', 'services'],
  ['Gallery', 'gallery'],
  ['Contact', 'contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-white/95 text-black backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <a href="#home" className="flex items-center">
          <img
            src="/images/picture/icon.webp"
            alt="Marci Metzger - The Ridge Realty Group"
            className="h-12 w-auto object-contain md:h-14"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
          {links.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className="relative text-xs font-semibold uppercase tracking-[0.14em] text-black/65 transition hover:text-black"
            >
              {label}
            </a>
          ))}

          <a
            href="tel:+12069196886"
            className="inline-flex items-center gap-2 rounded-full bg-[#172126] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-black"
          >
            <Phone size={14} />
            Call Now
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-black transition hover:bg-black hover:text-white lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <div className="border-t border-black/10 bg-white lg:hidden">
          <nav className="mx-auto max-w-7xl px-6 py-5">
            <div className="flex flex-col">
              {links.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="border-b border-black/5 py-4 text-sm font-medium uppercase tracking-[0.14em] text-black/70 transition hover:text-black"
                >
                  {label}
                </a>
              ))}
            </div>

            <a
              href="tel:+12069196886"
              onClick={() => setOpen(false)}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#172126] px-5 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-black"
            >
              <Phone size={16} />
              Call Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}