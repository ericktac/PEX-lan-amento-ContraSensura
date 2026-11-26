export default function FinalCTA() {
  return (
    <section className="py-24 px-6 bg-brand-black text-off-white overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-serif mb-6">
          Descubra a Contra Sensura
        </h2>

        <p className="text-xl text-off-white/70 mb-10 max-w-xl mx-auto leading-relaxed">
          Conheça a coleção e encontre sua própria expressão.
        </p>

        <a 
          href="#collection"
          className="inline-block bg-brand-nude text-brand-black px-12 py-5 text-sm uppercase tracking-widest hover:bg-white transition-colors duration-300 min-w-[200px]"
        >
          Explorar Coleção
        </a>
      </div>
    </section>
  )
}
