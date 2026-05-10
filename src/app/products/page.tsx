'use client';

import { useState } from 'react';
import { PRODUCTS, CATEGORIES, WA_GENERAL, type CategoryId, type Material } from '../../../lib/products';

const MATERIALS: Material[] = ['Iron', 'Steel', 'Brass'];

function WaIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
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

  const hasMaterialFilter = activeCategory !== 'tailoring-tape' && activeCategory !== 'all';
  const showMaterialFilter = activeCategory === 'all' || hasMaterialFilter;

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Page header */}
      <div className="bg-red-700 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-red-200 text-sm font-semibold uppercase tracking-widest mb-2">Browse</p>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Product Catalogue</h1>
          <p className="text-red-100 text-lg max-w-xl">
            {PRODUCTS.length}+ products across 4 categories. Click &quot;Order&quot; on any product to enquire via WhatsApp.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Filters */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5 mb-10 space-y-5">
          {/* Category filter */}
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Category</p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => { setActiveCategory('all'); setActiveMaterial('all'); }}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  activeCategory === 'all'
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                All ({PRODUCTS.length})
              </button>
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => { setActiveCategory(cat.id); setActiveMaterial('all'); }}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                    activeCategory === cat.id
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat.icon} {cat.name} ({cat.count})
                </button>
              ))}
            </div>
          </div>

          {/* Material filter (not for tapes) */}
          {showMaterialFilter && (
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Material</p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setActiveMaterial('all')}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                    activeMaterial === 'all'
                      ? 'bg-gray-800 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  All Materials
                </button>
                {MATERIALS.map(mat => (
                  <button
                    key={mat}
                    onClick={() => setActiveMaterial(mat)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                      activeMaterial === mat
                        ? mat === 'Iron'
                          ? 'bg-gray-700 text-white'
                          : mat === 'Steel'
                          ? 'bg-blue-700 text-white'
                          : 'bg-yellow-600 text-white'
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

        {/* Result count */}
        <p className="text-sm text-gray-500 mb-6">
          Showing <span className="font-semibold text-gray-800">{filtered.length}</span> products
          {activeMaterial !== 'all' && <span> · {activeMaterial}</span>}
        </p>

        {/* Sections per category */}
        {activeCategory === 'all' ? (
          CATEGORIES.map(cat => {
            const catProducts = filtered.filter(p => p.category === cat.id);
            if (catProducts.length === 0) return null;
            return (
              <section key={cat.id} id={cat.id} className="mb-16">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">
                    <span className="mr-2">{cat.icon}</span>{cat.name}
                  </h2>
                  <span className="text-sm text-gray-500">{catProducts.length} products</span>
                </div>
                <ProductGrid products={catProducts} />
              </section>
            );
          })
        ) : (
          <ProductGrid products={filtered} />
        )}

        {filtered.length === 0 && (
          <div className="text-center py-24 text-gray-400">
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-lg font-medium">No products found for this combination.</p>
          </div>
        )}

        {/* WhatsApp inquiry */}
        <div className="mt-16 bg-red-700 rounded-2xl p-10 text-center text-white">
          <h3 className="text-2xl font-bold mb-3">Can&apos;t find what you need?</h3>
          <p className="text-red-100 mb-8">Contact us on WhatsApp with your requirements and we&apos;ll help you find the right product.</p>
          <a
            href={WA_GENERAL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-4 rounded-full transition-colors"
          >
            <WaIcon /> Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

function ProductGrid({ products }: { products: typeof PRODUCTS }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {products.map(product => (
        <div key={product.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md hover:border-red-200 transition-all group">
          <div className="aspect-square bg-gray-50 overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="p-3">
            <p className="text-[10px] text-gray-400 font-mono mb-0.5">{product.sku}</p>
            <h3 className="text-xs font-semibold text-gray-900 leading-snug mb-2">{product.name}</h3>
            <div className="flex items-center justify-between mb-3">
              {product.material && (
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                  product.material === 'Iron' ? 'bg-gray-100 text-gray-600' :
                  product.material === 'Steel' ? 'bg-blue-50 text-blue-700' :
                  'bg-yellow-50 text-yellow-700'
                }`}>
                  {product.material}
                </span>
              )}
              {product.price && (
                <span className="text-xs font-bold text-gray-800">₹{product.price}</span>
              )}
            </div>
            <a
              href={product.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 w-full bg-green-500 hover:bg-green-600 text-white text-xs font-semibold py-2 rounded-lg transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Order
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
