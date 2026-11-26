export default function EditorialCampaign() {
  const images = [
    'Imagens/Calça Feminina Color Denim Flare - Contra Sensura/90_cala_feminina_color_denim_flare_contra_sensura_2_20261117161316_e5962f1016b7.webp',
    'Imagens/Calça Feminina Reta Elástico Cós Traseiro - Contra Sensura/90_cala_feminina_reta_elstico_cs_traseiro_contra_se_1_20261118100601_faa6ebe75005.webp',
    'Imagens/Camisa Feminina Alfaiataria Linho - Contra Sensura/90_camisa_feminina_alfaiataria_linho_contra_sensura_1_20261118111256_b9a56fc1af7f.webp',
  ]

  return (
    <section className="py-24 px-6 bg-off-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* First Large Image */}
        <div className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="order-2 md:order-1">
              <img 
                src={images[0]}
                alt="Editorial Campaign"
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="order-1 md:order-2 pl-8 md:pl-16 flex flex-col justify-center">
              <h2 className="text-4xl md:text-5xl font-serif mb-6 text-brand-black">
                A Coleção
              </h2>
              <p className="text-brand-black/70 leading-relaxed max-w-md">
                Peças desenhadas para mulheres que buscam expressão, elegância e personalidade. 
                Cada peça conta uma história de autenticidade e sofisticação contemporânea.
              </p>
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {images.map((src, index) => (
            <div 
              key={index}
              className={`overflow-hidden ${index === 2 ? 'md:col-span-2' : ''}`}
            >
              <img 
                src={src}
                alt={`Editorial ${index + 1}`}
                className="w-full h-[300px] md:h-[400px] object-cover hover:scale-105 transition-transform duration-700 ease-in-out"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
