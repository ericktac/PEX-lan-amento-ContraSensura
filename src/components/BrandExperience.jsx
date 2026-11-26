export default function BrandExperience() {
  return (
    <section className="py-24 px-6 bg-off-white overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
        {/* Image */}
        <div className="order-2 md:order-1">
          <img 
            src="Imagens/Camisa Feminina Alfaiataria Linho - Contra Sensura/90_camisa_feminina_alfaiataria_linho_contra_sensura_2_20261118111256_63da68bc4e22.webp"
            alt="Brand Experience"
            className="w-full h-[500px] object-cover"
          />
        </div>

        {/* Text */}
        <div className="order-1 md:order-2 pl-0 md:pl-16 flex flex-col justify-center">
          <h2 className="text-3xl md:text-4xl font-serif mb-6 text-brand-black">
            YOUR STYLE.<br />
            YOUR IDENTITY.<br />
            <span className="text-brand-nude">YOUR RULES.</span>
          </h2>

          <p className="text-brand-black/70 leading-relaxed mb-8 max-w-md">
            CONTRA SENSURA é mais que moda. É uma declaração de estilo pessoal, 
            uma celebração da feminilidade contemporânea e um convite para viver 
            sem limites.
          </p>

          <a 
            href="#collection"
            className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-brand-black hover:text-brand-nude transition-colors duration-300 group"
          >
            <span>Explorar Coleção</span>
            <svg 
              className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
