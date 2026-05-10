import Link from 'next/link';
import { PRODUCTS, CATEGORIES, WA_GENERAL } from '../../lib/products';

function WaIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function HomePage() {
  const featuredCategories = CATEGORIES.slice(0, 3);

  return (
    <div className="bg-white selection:bg-red-200 selection:text-red-900">
      
      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-red-950 via-red-900 to-red-800">
        {/* Premium glowing orbs for background texture */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-red-600/20 blur-[120px]" />
          <div className="absolute -bottom-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-red-500/10 blur-[100px]" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-red-50 text-xs font-semibold px-4 py-2 rounded-full mb-8 uppercase tracking-[0.2em] shadow-lg">
              <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></span>
              Trusted by Tailors Across India
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] mb-8 tracking-tight">
              Premium <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-600 drop-shadow-sm">
                Tailoring
              </span> <br />
              Accessories
            </h1>
            <p className="text-red-100/90 text-lg md:text-2xl mb-10 leading-relaxed max-w-2xl font-light">
              Dress hooks, hook &amp; eye sets, dress eyes, and tailoring tapes — engineered with precision in Iron, Steel &amp; Brass.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-5">
              <a
                href={WA_GENERAL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-4 rounded-full text-base transition-all duration-300 shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_30px_rgba(34,197,94,0.5)] hover:-translate-y-1"
              >
                <WaIcon /> Order on WhatsApp
              </a>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-red-900 font-bold px-8 py-4 rounded-full text-base transition-all duration-300 hover:-translate-y-1"
              >
                Browse Catalogue
              </Link>
            </div>
          </div>
        </div>

        {/* Stats bar - Glassmorphism */}
        <div className="relative bg-white/5 backdrop-blur-xl border-t border-white/10 shadow-2xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
              {[
                { number: '60+', label: 'Products' },
                { number: '4', label: 'Categories' },
                { number: '3', label: 'Materials' },
                { number: '100%', label: 'Quality Assured' },
              ].map(stat => (
                <div key={stat.label} className="px-4">
                  <div className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-white/70 drop-shadow-sm">
                    {stat.number}
                  </div>
                  <div className="text-xs text-red-200/80 uppercase tracking-[0.15em] mt-2 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ────────────────────────────────────────────────────── */}
      <section className="py-24 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-red-600 text-sm font-bold uppercase tracking-[0.2em] mb-3">Our Range</p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Product Categories</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {CATEGORIES.map(cat => (
              <Link
                key={cat.id}
                href={`/products#${cat.id}`}
                className="group bg-white rounded-3xl p-8 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(220,38,38,0.08)] hover:border-red-200 transition-all duration-500 hover:-translate-y-2 flex flex-col items-center text-center"
              >
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center text-4xl mb-6 shadow-inner group-hover:scale-110 transition-transform duration-500">
                  {cat.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-red-600 transition-colors">{cat.name}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-6 flex-grow">{cat.description}</p>
                <span className="inline-block bg-slate-100 text-slate-600 group-hover:bg-red-50 group-hover:text-red-600 text-xs font-bold px-4 py-1.5 rounded-full transition-colors">
                  {cat.count} products
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── MATERIALS ─────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-red-600 text-sm font-bold uppercase tracking-[0.2em] mb-3">Material Options</p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Engineered for Excellence</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Iron',
                gradient: 'from-slate-100 to-slate-50',
                border: 'border-slate-200',
                badgeBg: 'bg-slate-800',
                desc: 'Economical and reliable. Ideal for everyday garments and high-volume tailoring. Available in standard white and golden finishes.',
                priceFrom: '₹50',
              },
              {
                name: 'Steel',
                gradient: 'from-blue-50 to-white',
                border: 'border-blue-100',
                badgeBg: 'bg-blue-600',
                desc: 'Stainless steel hooks for rust-free durability. Perfect for garments requiring long-lasting, corrosion-resistant closures.',
                priceFrom: '₹80',
              },
              {
                name: 'Brass',
                gradient: 'from-yellow-50 to-orange-50/30',
                border: 'border-yellow-200',
                badgeBg: 'bg-yellow-600',
                desc: 'Premium brass hooks with superior finish. Ideal for bridal wear, lehengas, and high-end garments requiring a luxurious touch.',
                priceFrom: '₹100',
              },
            ].map((mat) => (
              <div key={mat.name} className={`relative overflow-hidden rounded-3xl border ${mat.border} bg-gradient-to-b ${mat.gradient} p-8 shadow-sm hover:shadow-xl transition-all duration-300 group`}>
                <div className={`absolute top-0 right-0 w-32 h-32 bg-white/40 rounded-full blur-3xl -mr-10 -mt-10 transition-transform group-hover:scale-150`}></div>
                <div className="relative z-10">
                  <div className={`inline-block text-sm font-bold px-5 py-2 rounded-full mb-6 text-white shadow-md ${mat.badgeBg}`}>
                    {mat.name}
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-8 text-sm md:text-base min-h-[80px]">{mat.desc}</p>
                  <div className="flex items-end gap-2">
                    <p className="text-sm text-slate-500 font-medium">Starting from</p>
                    <p className="text-2xl font-black text-slate-900">{mat.priceFrom}<span className="text-sm font-medium text-slate-500">/doz</span></p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ─────────────────────────────────────────────── */}
      <section className="py-24 bg-slate-50 border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {featuredCategories.map((cat, idx) => {
            const products = PRODUCTS.filter(p => p.category === cat.id).slice(0, 4);
            return (
              <div key={cat.id} id={cat.id} className={idx !== 0 ? "mt-24" : ""}>
                <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{cat.icon}</span>
                      <p className="text-red-600 text-sm font-bold uppercase tracking-[0.1em]">Featured Collection</p>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">{cat.name}</h2>
                  </div>
                  <Link
                    href={`/products#${cat.id}`}
                    className="hidden sm:inline-flex items-center gap-2 text-sm font-bold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-5 py-2.5 rounded-full transition-colors"
                  >
                    View entire collection &rarr;
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {products.map(product => (
                    <div key={product.id} className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-xl hover:border-red-100 transition-all duration-300 group flex flex-col">
                      <div className="aspect-square bg-slate-50 relative overflow-hidden">
                        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity z-10 rounded-t-2xl"></div>
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          className="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 transition-transform duration-700 ease-out"
                        />
                      </div>
                      <div className="p-6 flex flex-col flex-grow">
                        <p className="text-xs text-slate-400 font-mono font-medium mb-2 tracking-wider">{product.sku}</p>
                        <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug line-clamp-2">{product.name}</h3>
                        
                        <div className="flex-grow">
                          {product.material && (
                            <span className="inline-block text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md font-semibold mb-4">
                              {product.material}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                          {product.price && (
                            <p className="text-lg font-black text-slate-900">₹{product.price}<span className="text-xs font-medium text-slate-500">/doz</span></p>
                          )}
                          <a
                            href={product.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-1.5 bg-green-500 hover:bg-green-600 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors shadow-md shadow-green-500/20"
                          >
                            <WaIcon /> Order
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 text-center sm:hidden">
                  <Link
                    href={`/products#${cat.id}`}
                    className="inline-flex items-center justify-center w-full gap-2 border-2 border-slate-200 text-slate-700 font-bold px-6 py-3.5 rounded-xl text-sm hover:bg-slate-50 transition-colors"
                  >
                    View all {cat.name}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── WHY US ────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-red-600 text-sm font-bold uppercase tracking-[0.2em] mb-3">Why Choose Us</p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">The MI Stitch Difference</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {[
              {
                // Premium Factory SVG instead of emoji
                icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
                title: 'Direct from Manufacturer',
                desc: 'No middlemen. We manufacture and distribute our accessories directly, ensuring consistent quality and strictly competitive pricing.',
              },
              {
                // Premium Shield Check SVG instead of emoji
                icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
                title: 'Uncompromised Quality',
                desc: 'From basic iron hooks to premium brass closures — over 60 precision-engineered SKUs across 4 categories to meet every tailoring standard.',
              },
              {
                // Premium Package SVG instead of emoji
                icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>,
                title: 'Seamless Bulk Ordering',
                desc: 'Optimized for garment manufacturers, retail distributors, and wholesale buyers. Streamlined bulk order processing directly via WhatsApp.',
              },
            ].map((item, idx) => (
              <div key={idx} className="group flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mb-6 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
                <p className="text-slate-500 text-base leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section className="relative py-24 bg-slate-900 overflow-hidden">
        {/* Background gradient flares */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl opacity-40 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-yellow-500 blur-[100px] rounded-full mix-blend-screen" style={{ transform: 'translateY(30%) scale(0.8)' }}></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Ready to Upgrade Your Inventory?
          </h2>
          <p className="text-slate-300 text-lg md:text-xl mb-12 font-light max-w-2xl mx-auto">
            Message us on WhatsApp with your required product SKUs and quantities. Our team will promptly assist you with wholesale pricing and dispatch details.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <a
              href={WA_GENERAL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-400 text-white font-bold px-10 py-4 rounded-full text-lg transition-all duration-300 shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_40px_rgba(34,197,94,0.6)] hover:-translate-y-1"
            >
              <WaIcon /> Order on WhatsApp
            </a>
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-slate-900 font-bold px-10 py-4 rounded-full text-lg transition-all duration-300 hover:-translate-y-1"
            >
              Explore Full Catalogue
            </Link>
          </div>
          <div className="mt-12 inline-block border border-white/10 bg-white/5 backdrop-blur-sm rounded-full px-6 py-2">
            <p className="text-slate-300 text-sm font-medium">
              Prefer calling? <a href="tel:+918047644107" className="text-white hover:text-red-400 font-bold transition-colors ml-1">+91 80476 44107</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}