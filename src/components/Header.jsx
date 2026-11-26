import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-off-white/90 backdrop-blur-md border-b border-brand-black/5">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-serif font-bold tracking-tight text-brand-black">
          CONTRA SENSURA
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#collection" className="text-sm uppercase tracking-widest text-brand-black/70 hover:text-brand-black transition-colors duration-300">
            Coleção
          </a>
          <a href="#about" className="text-sm uppercase tracking-widest text-brand-black/70 hover:text-brand-black transition-colors duration-300">
            Marca
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-brand-black"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-off-white border-t border-brand-black/5">
          <div className="px-6 py-4 flex flex-col gap-4">
            <a 
              href="#collection" 
              className="text-sm uppercase tracking-widest text-brand-black/70 hover:text-brand-black transition-colors duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              Coleção
            </a>
            <a 
              href="#about" 
              className="text-sm uppercase tracking-widest text-brand-black/70 hover:text-brand-black transition-colors duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              Marca
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
