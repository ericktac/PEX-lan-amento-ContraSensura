import { useEffect, useRef, useState } from 'react'
import { trackEvent } from '../lib/analytics'

// Cores representativas dos swatches redondos (o nome fica no tooltip/aria-label)
const COLOR_SWATCHES = {
  'Jeans': '#5b7a9c',
  'Verde Militar': '#5b6236',
  'Vermelho': '#b02b2b',
  'Azul': '#365f91',
  'Branco': '#ffffff',
  'Vinho': '#7b2d3b',
  'Rosa': '#e5a7b5',
  'Marrom': '#7a5230',
  'Creme': '#f0e7d2',
  'Off white': '#f6f3ec',
}

function getSwatch(color) {
  return COLOR_SWATCHES[color] || '#d8d3c8'
}

// Preço em destaque: valor principal forte + desconto/atualização menor
function parsePrice(price) {
  const [main, ...rest] = price.split(' ou ')
  return { main, secondary: rest.join(' ') }
}

// Swatches redondos com a cor em si
function ColorSwatches({ colors, size = 'sm' }) {
  const sizeCls = size === 'sm' ? 'w-5 h-5' : 'w-7 h-7'
  return (
    <div className="flex flex-wrap items-center gap-2">
      {colors.map((color) => (
        <span
          key={color}
          title={color}
          aria-label={`Cor: ${color}`}
          className={`${sizeCls} rounded-full border border-brand-black/20 shadow-[0_1px_3px_rgba(15,15,15,0.15)]`}
          style={{ backgroundColor: getSwatch(color) }}
        />
      ))}
    </div>
  )
}

export default function Collection({ products }) {
  const [activeProduct, setActiveProduct] = useState(null)
  const sectionRef = useRef(null)
  const viewTracked = useRef(false)

  // Funil 1: visualização da seção de coleção (uma vez por sessão)
  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !viewTracked.current) {
            viewTracked.current = true
            trackEvent('view_collection', { productCount: products.length })
            observer.disconnect()
          }
        }
      },
      { threshold: 0, rootMargin: '0px 0px -25% 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [products.length])

  // Funil 2: abertura do card detalhado
  const openProduct = (product) => {
    trackEvent('modal_open', {
      productId: product.id,
      productName: product.name,
      price: product.price,
    })
    setActiveProduct(product)
  }

  return (
    <section id="collection" ref={sectionRef} className="py-24 px-6 bg-natural-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4 text-brand-black">
            The Collection
          </h2>
          <p className="text-brand-black/70 max-w-xl mx-auto">
            Descubra peças exclusivas que celebram sua personalidade e estilo único.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {products.map((product) => (
            <ProductCard 
              key={product.id}
              product={product}
              onProductClick={() => openProduct(product)}
            />
          ))}
        </div>

        {/* Active Product Modal */}
        {activeProduct && (
          <ProductModal 
            product={activeProduct}
            onClose={() => setActiveProduct(null)}
          />
        )}
      </div>
    </section>
  )
}

// Product Card Component
function ProductCard({ product, onProductClick }) {
  const [isHovered, setIsHovered] = useState(false)
  const { main, secondary } = parsePrice(product.price)

  return (
    <div 
      className="group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onProductClick}
    >
      {/* Images */}
      <div className="relative overflow-hidden mb-5 bg-brand-black/5">
        <img 
          src={product.images[0]}
          alt={product.name}
          className={`w-full h-[450px] object-cover transition-transform duration-700 ease-in-out ${isHovered ? 'scale-105' : ''}`}
        />
        {product.images.length > 1 && (
          <div className="absolute top-4 left-4 flex gap-2">
            {product.images.slice(1, 3).map((img, idx) => (
              <img 
                key={idx}
                src={img}
                alt={`${product.name} variant ${idx + 1}`}
                className="w-16 h-20 object-cover border-2 border-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            ))}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="text-left">
        <h3 className="text-lg font-serif text-brand-black mb-3 group-hover:text-brand-nude transition-colors duration-300">
          {product.name}
        </h3>

        {/* Preço em destaque */}
        <div className="mb-4">
          <p className="text-2xl font-semibold text-brand-black leading-tight">
            {main}
          </p>
          {secondary && (
            <p className="text-xs text-brand-black/60 mt-1">{secondary}</p>
          )}
        </div>

        {/* Tamanhos e Cores */}
        <div className="space-y-3 mb-5">
          <div className="flex items-start gap-3">
            <span className="shrink-0 w-20 pt-1.5 text-[11px] font-medium uppercase tracking-widest text-brand-black/50">
              Tamanhos
            </span>
            <div className="flex flex-wrap gap-1.5">
              {product.sizes.map((size) => (
                <span 
                  key={size}
                  className="text-xs font-semibold uppercase tracking-wider text-brand-black bg-white border border-brand-black/25 px-2.5 py-1"
                >
                  {size}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="shrink-0 w-20 text-[11px] font-medium uppercase tracking-widest text-brand-black/50">
              Cores
            </span>
            <ColorSwatches colors={product.colors} />
          </div>
        </div>

        {/* CTA Button */}
        <a
          href={product.preorderUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            e.stopPropagation()
            trackEvent('preorder_click', {
              productId: product.id,
              productName: product.name,
              price: product.price,
              source: 'card',
            })
          }}
          className="inline-flex w-full items-center justify-center gap-2 bg-brand-black text-off-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-brand-nude hover:text-brand-black transition-all duration-300"
        >
          <span>Conhecer Peça</span>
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
  )
}

// Product Modal Component
function ProductModal({ product, onClose }) {
  const { main, secondary } = parsePrice(product.price)
  const [mainImage, ...restImages] = product.images

  return (
    <div 
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div 
        className="modal-scroll bg-off-white rounded-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header fixo */}
        <div className="sticky top-0 z-10 bg-off-white/95 backdrop-blur-sm border-b border-brand-black/10 px-6 py-4 flex justify-between items-center gap-4">
          <h3 className="text-lg md:text-xl font-serif text-brand-black truncate">
            {product.name}
          </h3>
          <button 
            onClick={onClose}
            className="shrink-0 p-2 hover:bg-brand-black/5 rounded-full transition-colors duration-300"
            aria-label="Fechar"
          >
            <svg className="w-5 h-5 text-brand-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Imagens: principal em destaque + grade */}
          <div>
            <div className="overflow-hidden rounded-lg bg-brand-black/5">
              <img 
                src={mainImage}
                alt={`${product.name} 1`}
                className="w-full aspect-square object-cover transition-transform duration-700 ease-in-out hover:scale-105"
              />
            </div>
            {restImages.length > 0 && (
              <div className="grid grid-cols-2 gap-4 mt-4">
                {restImages.map((img, idx) => (
                  <div key={idx} className="overflow-hidden rounded-lg bg-brand-black/5">
                    <img 
                      src={img}
                      alt={`${product.name} ${idx + 2}`}
                      className="w-full aspect-square object-cover transition-transform duration-700 ease-in-out hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Info — fica fixa ao rolar as imagens */}
          <div className="self-start md:sticky md:top-20">
            {/* Preço */}
            <div className="mb-6 pb-6 border-b border-brand-black/10">
              <p className="text-3xl font-serif text-brand-black leading-tight">{main}</p>
              {secondary && (
                <p className="text-sm text-brand-black/60 mt-1">{secondary}</p>
              )}
            </div>

            {/* Tamanhos */}
            <div className="mb-5">
              <span className="block text-xs font-medium text-brand-black/50 uppercase tracking-widest mb-2.5">
                Tamanhos
              </span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <span 
                    key={size}
                    className="text-sm font-medium text-brand-black bg-white border border-brand-black/20 px-4 py-2 hover:border-brand-black hover:bg-brand-black hover:text-off-white transition-colors duration-200 cursor-default"
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>

            {/* Cores */}
            <div className="mb-8">
              <span className="block text-xs font-medium text-brand-black/50 uppercase tracking-widest mb-2.5">
                Cores
              </span>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <span 
                    key={color}
                    className="inline-flex items-center gap-2 text-sm font-medium text-brand-black bg-white border border-brand-black/20 px-3 py-2"
                  >
                    <span 
                      className="w-5 h-5 rounded-full border border-brand-black/20 shrink-0"
                      style={{ backgroundColor: getSwatch(color) }}
                    />
                    {color}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <a
              href={product.preorderUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('preorder_click', {
                  productId: product.id,
                  productName: product.name,
                  price: product.price,
                  source: 'modal',
                })
              }
              className="inline-flex w-full items-center justify-center gap-2 bg-brand-black text-off-white px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] hover:bg-brand-nude hover:text-brand-black transition-all duration-300"
            >
              Acessar Pré-Venda
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
