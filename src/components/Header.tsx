import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onRequestProposal: () => void;
}

const NAV_LINKS = [
  { href: '#design', label: 'Design' },
  { href: '#showroom', label: 'Showroom' },
  { href: '#interior', label: 'Interior' },
  { href: '#ficha-tecnica', label: 'Ficha Técnica' },
  { href: '#galeria', label: 'Galeria' },
];

export function Header({ onRequestProposal }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#08090C]/80 backdrop-blur-md border-b border-white/8">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#apresentacao"
          className="font-display text-xl lg:text-2xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626]"
        >
          911 Carrera GTS
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-[#DC2626] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestProposal}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Solicitar Proposta
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-neutral-200 hover:text-white border border-white/12 rounded-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-[#DC2626]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#0B0D12] border-b border-white/10 px-6 py-4 space-y-3">
          <nav aria-label="Navegação móvel" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-sm font-medium text-neutral-200 hover:text-white border-b border-white/6"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onRequestProposal();
            }}
            className="w-full py-3 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-sm transition-colors cursor-pointer"
          >
            Solicitar Proposta
          </button>
        </div>
      )}
    </header>
  );
}
