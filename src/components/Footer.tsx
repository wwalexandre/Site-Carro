export function Footer() {
  return (
    <footer className="bg-[#06070A] border-t border-white/10 py-10">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-display text-lg font-semibold text-white">
            Porsche 911 Carrera GTS (992.2)
          </p>
          <p className="text-xs text-neutral-400">
            Showroom automotivo digital demonstrativo · Especificações técnicas verificadas do modelo 2025.
          </p>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-6 text-xs text-neutral-400">
          <a href="#apresentacao" className="hover:text-white transition-colors">
            Apresentação
          </a>
          <a href="#design" className="hover:text-white transition-colors">
            Design
          </a>
          <a href="#showroom" className="hover:text-white transition-colors">
            Showroom
          </a>
          <a href="#interior" className="hover:text-white transition-colors">
            Interior
          </a>
          <a href="#ficha-tecnica" className="hover:text-white transition-colors">
            Ficha Técnica
          </a>
          <a href="#galeria" className="hover:text-white transition-colors">
            Galeria
          </a>
        </nav>
      </div>
    </footer>
  );
}
