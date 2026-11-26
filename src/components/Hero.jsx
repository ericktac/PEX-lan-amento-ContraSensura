export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="Imagens/Calça Feminina Color Denim Flare - Contra Sensura/90_cala_feminina_color_denim_flare_contra_sensura_1_20261117161316_78d9c175f989.webp"
          alt="Contra Sensura Campaign"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-serif font-medium text-white mb-6 leading-tight">
          BEYOND THE ORDINARY
        </h1>
        
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto font-light leading-relaxed">
          Uma nova expressão da moda feminina. Uma identidade que não precisa seguir padrões.
        </p>
        
        <a 
          href="#collection"
          className="inline-block bg-white text-brand-black px-10 py-4 text-sm uppercase tracking-widest hover:bg-brand-black hover:text-white transition-all duration-500 ease-in-out min-w-[200px]"
        >
          Explore a Coleção
        </a>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}
