'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import type { WCProduct, WCCategory } from '../../../lib/woocommerce';
import EnquiryButton from '../../../components/EnquiryButton';

interface Props {
  products: WCProduct[];
  categories: WCCategory[];
  initialCategory?: string;
}

function ProductCard({ product }: { product: WCProduct }) {
  const img = product.images[0]?.src;
  const category = product.categories[0]?.name;
  return (
    <div className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-slate-200/60 hover:border-blue-100 transition-all duration-300 hover:-translate-y-1.5 flex flex-col">
      <Link href={`/products/${product.id}`}>
        <div className="aspect-square bg-gradient-to-br from-slate-50 to-blue-50/20 relative overflow-hidden flex-shrink-0">
          {img ? (
            <img
              src={img}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg className="w-16 h-16 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
          {category && (
            <div className="absolute top-2.5 left-2.5">
              <span className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-700/80 text-white backdrop-blur-sm">
                {category}
              </span>
            </div>
          )}
        </div>
      </Link>
      <div className="p-4 flex flex-col flex-grow">
        <Link href={`/products/${product.id}`}>
          <h3 className="text-sm font-extrabold text-slate-900 leading-snug mb-2 group-hover:text-blue-700 transition-colors line-clamp-2 flex-grow">
            {product.name}
          </h3>
        </Link>
        {product.short_description && (
          <p
            className="text-[11px] text-slate-400 leading-relaxed mb-3 line-clamp-2"
            dangerouslySetInnerHTML={{ __html: product.short_description }}
          />
        )}
        <div className="mt-auto pt-3 border-t border-slate-50 flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            B2B Enquiry
          </span>
          <EnquiryButton
            productId={product.id}
            productName={product.name}
            className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-600 bg-blue-50 group-hover:bg-blue-600 group-hover:text-white px-2.5 py-1 rounded-full transition-all duration-200 flex-shrink-0"
          >
            Enquire Now
          </EnquiryButton>
        </div>
      </div>
    </div>
  );
}

export default function ProductsClient({ products, categories, initialCategory }: Props) {
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory ?? 'all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let list = products;
    if (activeCategory !== 'all') {
      list = list.filter(p => p.categories.some(c => c.slug === activeCategory));
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q));
    }
    return list;
  }, [products, activeCategory, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-10">
        <div className="p-5 space-y-5">
          {/* Search */}
          <div className="relative">
            <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-blue-400 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
            />
          </div>

          {/* Category filter */}
          {categories.length > 0 && (
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Category</p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setActiveCategory('all')}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                    activeCategory === 'all'
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  All ({products.length})
                </button>
                {categories.map(cat => {
                  const count = products.filter(p => p.categories.some(c => c.slug === cat.slug)).length;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.slug)}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                        activeCategory === cat.slug
                          ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {cat.name} ({count})
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Summary bar */}
        <div className="border-t border-slate-100 px-5 py-3 bg-slate-50/50 flex items-center justify-between">
          <p className="text-xs text-slate-500 font-semibold">
            <span className="text-slate-900 font-black">{filtered.length}</span> products
            {activeCategory !== 'all' && (
              <span className="text-slate-400"> · {categories.find(c => c.slug === activeCategory)?.name}</span>
            )}
          </p>
          {(activeCategory !== 'all' || search) && (
            <button
              onClick={() => { setActiveCategory('all'); setSearch(''); }}
              className="text-xs font-bold text-blue-500 hover:text-blue-700 transition-colors"
            >
              Clear ✕
            </button>
          )}
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {filtered.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-28">
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <p className="text-lg font-bold text-slate-400">No products found.</p>
          <button
            onClick={() => { setActiveCategory('all'); setSearch(''); }}
            className="mt-4 text-sm font-bold text-blue-500 hover:text-blue-700 transition-colors"
          >
            Clear filters →
          </button>
        </div>
      )}

      {/* Enquiry Banner */}
      <div className="mt-16 relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 p-10 md:p-14 text-center">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-full bg-blue-500/10 blur-[80px] rounded-full" />
        </div>
        <div className="relative z-10">
          <p className="text-cyan-400 text-xs font-black uppercase tracking-[0.25em] mb-3">Need Help?</p>
          <h3 className="text-2xl md:text-3xl font-black text-white mb-3">Can't find what you need?</h3>
          <p className="text-slate-400 mb-8 max-w-md mx-auto text-sm leading-relaxed">
            Send us your requirements and we'll help you find the right pharmaceutical product at the right price.
          </p>
          <EnquiryButton className="inline-flex items-center gap-2.5 bg-white text-blue-900 hover:bg-blue-50 font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-xl hover:-translate-y-0.5">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Send Enquiry
          </EnquiryButton>
        </div>
      </div>
    </div>
  );
}
