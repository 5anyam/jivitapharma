'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PRODUCTS, CATEGORIES, WA_GENERAL, type CategoryId, type Material } from '../../../lib/products';

const MATERIALS: Material[] = ['Iron', 'Steel', 'Brass'];

const DESCRIPTIONS: Record<string, Record<string, string>> = {
  'dress-hooks': {
    Iron:  'High-volume hooks for sarees, blouses & salwar kameez. Standard white or golden finish.',
    Steel: 'Rust-free closures ideal for formal & export garments. Corrosion-resistant in all conditions.',
    Brass: 'Luxury finish hooks for bridal lehengas, designer blouses & couture garments.',
  },
  'hook-and-eye': {
    Iron:  'Complete hook & eye sets for everyday garments. Reliable snap-shut closure for daily wear.',
    Steel: 'Stainless steel sets for export-quality garments. Long-lasting in repeated wash cycles.',
    Brass: 'Premium bridal hook & eye sets. Tarnish-resistant with a refined metallic finish.',
  },
  'dress-eye': {
    Iron:  'Standalone dress eyes for everyday garments. Pairs with any standard hook closure.',
    Steel: 'Rust-resistant eyes ideal for formal and athletic wear. Durable through heavy use.',
    Brass: 'High-shine brass eyes for luxury lehengas & bridal blouses. Premium look and feel.',
  },
  'tailoring-tape': {
    '': 'Precision measuring tape for professional tailors. Durable fabric with clearly marked cm & inch graduations.',
  },
};

function getDescription(category: string, material?: string): string {
  const cat = DESCRIPTIONS[category];
  if (!cat) return '';
  return cat[material ?? ''] ?? cat[''] ?? '';
}

function WaIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>('all');
  const [activeMaterial, setActiveMaterial] = useState<Material | 'all'>('all');

  const filtered = PRODUCTS.filter(p => {
    const catMatch = activeCategory === 'all' || p.category === activeCategory;
    const matMatch = activeMaterial === 'all' || p.material === activeMaterial;
    return catMatch && matMatch;
  });

  const showMaterialFilter = activeCategory !== 'tailoring-tape';

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Page header */}
      <div className="relative bg-gradient-to-br from-red-950 via-red-900 to-red-800 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-[30%] -right-[10%] w-[60%] h-[70%] rounded-full bg-red-500/20 blur-[120px]" />
          <div className="absolute -bottom-[20%] -left-[5%] w-[40%] h-[50%] rounded-full bg-red-800/30 blur-[100px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <p className="text-red-300 text-xs font-black uppercase tracking-[0.25em] mb-3">Browse</p>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">Product Catalogue</h1>
          <p className="text-red-200/70 text-base md:text-lg max-w-lg leading-relaxed">
            {PRODUCTS.length}+ wholesale products. Click any card to enquire on WhatsApp.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Filters */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-10">
          <div className="p-5 space-y-5">
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3">Category</p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => { setActiveCategory('all'); setActiveMaterial('all'); }}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                    activeCategory === 'all'
                      ? 'bg-red-600 text-white shadow-lg shadow-red-600/20'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  All ({PRODUCTS.length})
                </button>
                {CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => { setActiveCategory(cat.id); setActiveMaterial('all'); }}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                      activeCategory === cat.id
                        ? 'bg-red-600 text-white shadow-lg shadow-red-600/20'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {cat.icon} {cat.name} ({cat.count})
                  </button>
                ))}
              </div>
            </div>

            {showMaterialFilter && (
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3">Material</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setActiveMaterial('all')}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                      activeMaterial === 'all' ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    All Materials
                  </button>
                  {MATERIALS.map(mat => (
                    <button
                      key={mat}
                      onClick={() => setActiveMaterial(mat)}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                        activeMaterial === mat
                          ? mat === 'Iron'  ? 'bg-slate-700 text-white'
                          : mat === 'Steel' ? 'bg-blue-700 text-white'
                          : 'bg-yellow-500 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {mat}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Active filter summary bar */}
          <div className="border-t border-gray-100 px-5 py-3 bg-gray-50/50 flex items-center justify-between">
            <p className="text-xs text-gray-500 font-semibold">
              <span className="text-gray-900 font-black">{filtered.length}</span> products
              {activeMaterial !== 'all' && <span className="text-gray-400"> · {activeMaterial}</span>}
              {activeCategory !== 'all' && <span className="text-gray-400"> · {CATEGORIES.find(c => c.id === activeCategory)?.name}</span>}
            </p>
            {(activeCategory !== 'all' || activeMaterial !== 'all') && (
              <button
                onClick={() => { setActiveCategory('all'); setActiveMaterial('all'); }}
                className="text-xs font-bold text-red-500 hover:text-red-700 transition-colors"
              >
                Clear filters ✕
              </button>
            )}
          </div>
        </div>

        {/* Products */}
        {activeCategory === 'all' ? (
          CATEGORIES.map(cat => {
            const catProducts = filtered.filter(p => p.category === cat.id);
            if (catProducts.length === 0) return null;
            return (
              <section key={cat.id} id={cat.id} className="mb-16">
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-2xl">{cat.icon}</span>
                  <div>
                    <h2 className="text-xl font-black text-gray-900">{cat.name}</h2>
                    <p className="text-xs text-gray-400 font-semibold">{catProducts.length} products</p>
                  </div>
                </div>
                <ProductGrid products={catProducts} />
              </section>
            );
          })
        ) : (
          <ProductGrid products={filtered} />
        )}

        {filtered.length === 0 && (
          <div className="text-center py-28">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <svg className="w-7 h-7 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <p className="text-lg font-bold text-gray-400">No products match this combination.</p>
            <button
              onClick={() => { setActiveCategory('all'); setActiveMaterial('all'); }}
              className="mt-4 text-sm font-bold text-red-500 hover:text-red-700 transition-colors"
            >
              Clear all filters →
            </button>
          </div>
        )}

        {/* WhatsApp inquiry banner */}
        <div className="mt-16 relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-red-950 to-slate-950 p-10 md:p-14 text-center">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-full bg-red-600/10 blur-[80px] rounded-full" />
          </div>
          <div className="relative z-10">
            <p className="text-red-400 text-xs font-black uppercase tracking-[0.25em] mb-3">Need Help?</p>
            <h3 className="text-2xl md:text-3xl font-black text-white mb-3">Can&apos;t find what you need?</h3>
            <p className="text-slate-400 mb-8 max-w-md mx-auto text-sm leading-relaxed">
              Message us on WhatsApp with your requirements and we&apos;ll help you find the right product at the right wholesale price.
            </p>
            <a
              href={WA_GENERAL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-xl shadow-green-500/20 hover:-translate-y-0.5"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductGrid({ products }: { products: typeof PRODUCTS }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-4 md:gap-5">
      {products.map(product => {
        const desc = getDescription(product.category, product.material);
        return (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:shadow-gray-200/60 hover:border-red-100 transition-all duration-350 hover:-translate-y-1.5 flex flex-col"
          >
            {/* Image */}
            <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden flex-shrink-0">
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              {/* Material badge on image */}
              {product.material && (
                <div className="absolute top-2.5 left-2.5">
                  <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full shadow-sm ${
                    product.material === 'Iron'  ? 'bg-slate-800/80 text-white' :
                    product.material === 'Steel' ? 'bg-blue-700/80 text-white' :
                    'bg-yellow-600/80 text-white'
                  } backdrop-blur-sm`}>
                    {product.material}
                  </span>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col flex-grow">
              <h3 className="text-sm font-extrabold text-gray-900 leading-snug mb-1.5 group-hover:text-red-600 transition-colors line-clamp-2">
                {product.name}
              </h3>
              {desc && (
                <p className="text-[11px] text-gray-400 leading-relaxed mb-3 line-clamp-2 flex-grow">
                  {desc}
                </p>
              )}
              <div className="mt-auto pt-3 border-t border-gray-50 flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold text-gray-400 flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Wholesale
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 group-hover:bg-green-500 group-hover:text-white px-2.5 py-1 rounded-full transition-all duration-200 flex-shrink-0">
                  <WaIcon /> Order
                </span>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
