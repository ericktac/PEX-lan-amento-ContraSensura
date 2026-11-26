export default function Footer() {
  return (
    <footer className="bg-off-white border-t border-brand-black/5">
      <div className="px-6 py-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-serif font-bold text-brand-black mb-4">
              CONTRA SENSURA
            </h3>
            <p className="text-brand-black/60 text-sm leading-relaxed">
              Moda feminina sofisticada para mulheres que celebram sua identidade e não seguem padrões.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm uppercase tracking-widest text-brand-black mb-4">
              Navegação
            </h4>
            <ul className="space-y-2">
              <li>
                <a 
                  href="#collection" 
                  className="text-brand-black/60 hover:text-brand-black transition-colors duration-300 text-sm"
                >
                  Coleção
                </a>
              </li>
              <li>
                <a 
                  href="#about" 
                  className="text-brand-black/60 hover:text-brand-black transition-colors duration-300 text-sm"
                >
                  Sobre a Marca
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Contact */}
          <div>
            <h4 className="text-sm uppercase tracking-widest text-brand-black mb-4">
              Contato
            </h4>
            <div className="space-y-3">
              <a 
                href="https://www.instagram.com/contrasensura" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-brand-black/60 hover:text-brand-black transition-colors duration-300 text-sm"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.102-6.999c-1.83-.359-3.526-.587-5.364-.587-1.838 0-3.535.228-5.365.587v1.74h1.637c1.032 0 1.942.775 1.942 1.81 0 1.036-.91 1.81-1.942 1.81H6.13v1.637c0 1.035.774 1.945 1.81 1.945h1.637c1.839 0 3.535-.229 5.365-.588v-1.74H9.082c-1.035 0-1.81-1.81-1.81-1.81s1.81-1.81 1.81-1.81h1.637v-1.637z"/>
                </svg>
                @contrasensura
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-brand-black/5 text-center">
          <p className="text-brand-black/40 text-xs uppercase tracking-widest">
            © 2026 CONTRA SENSURA. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
