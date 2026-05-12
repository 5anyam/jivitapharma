import Link from 'next/link';
import { PRODUCTS, CATEGORIES, WA_GENERAL } from '../../lib/products';

function WaIcon({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const cls = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-6 h-6' : 'w-5 h-5';
  return (
    <svg className={cls} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const MATERIAL_DATA = [
  {
    name: 'Iron',
    tagline: 'Reliable & Economical',
    desc: 'Ideal for high-volume tailoring and everyday garments. Available in white and golden finishes with consistent quality across every batch.',
    uses: ['Sarees', 'Blouses', 'Salwar Kameez', 'Everyday Garments'],
    gradient: 'from-slate-800 to-slate-900',
    accent: 'bg-slate-500',
    glow: 'shadow-slate-900/40',
    dot: 'bg-slate-400',
  },
  {
    name: 'Steel',
    tagline: 'Rust-Free Durability',
    desc: 'Stainless steel construction ensures zero corrosion, making these hooks suitable for garments that go through repeated washing and humid conditions.',
    uses: ['Formal Wear', 'Sports Apparel', 'Export Garments', 'Long-life Closures'],
    gradient: 'from-blue-700 to-blue-900',
    accent: 'bg-blue-500',
    glow: 'shadow-blue-900/40',
    dot: 'bg-blue-400',
  },
  {
    name: 'Brass',
    tagline: 'Luxury & Prestige',
    desc: 'Premium brass hooks with superior anti-tarnish finish. The preferred choice for bridal couture, designer lehengas, and high-end ethnic wear.',
    uses: ['Bridal Wear', 'Lehengas', 'Designer Blouses', 'Luxury Garments'],
    gradient: 'from-yellow-700 to-amber-900',
    accent: 'bg-yellow-500',
    glow: 'shadow-yellow-900/40',
    dot: 'bg-yellow-400',
  },
];

export default function HomePage() {
  const featuredCategories = CATEGORIES.slice(0, 3);

  return (
    <div className="bg-white selection:bg-red-200 selection:text-red-900">

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-red-950 via-red-900 to-red-800">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-red-600/20 blur-[120px]" />
          <div className="absolute -bottom-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-red-500/10 blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] rounded-full bg-yellow-600/5 blur-[80px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/20 text-red-50 text-xs font-bold px-5 py-2.5 rounded-full mb-10 uppercase tracking-[0.2em] shadow-lg">
              <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse flex-shrink-0" />
              Trusted by Tailors Across India
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.05] mb-8 tracking-tight">
              Premium <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-600">
                Tailoring
              </span>{' '}
              <br />
              Accessories
            </h1>
            <p className="text-red-100/80 text-lg md:text-xl mb-12 leading-relaxed max-w-xl font-light">
              Dress hooks, hook &amp; eye sets, dress eyes, and tailoring tapes — precision-engineered in Iron, Steel &amp; Brass for India's garment industry.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={WA_GENERAL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-4 rounded-full text-base transition-all duration-300 shadow-[0_0_30px_rgba(34,197,94,0.35)] hover:shadow-[0_0_45px_rgba(34,197,94,0.55)] hover:-translate-y-1"
              >
                <WaIcon size="lg" /> Order on WhatsApp
              </a>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/25 text-white hover:bg-white hover:text-red-900 font-bold px-8 py-4 rounded-full text-base transition-all duration-300 hover:-translate-y-1"
              >
                Browse Catalogue
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative bg-black/20 backdrop-blur-xl border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { number: '60+', label: 'Products' },
                { number: '4', label: 'Categories' },
                { number: '3', label: 'Materials' },
                { number: 'B2B', label: 'Wholesale Only' },
              ].map((stat, i) => (
                <div key={stat.label} className={`px-4 ${i > 0 ? 'border-l border-white/10' : ''}`}>
                  <div className="text-2xl md:text-3xl font-black text-white">{stat.number}</div>
                  <div className="text-xs text-red-200/70 uppercase tracking-[0.12em] mt-1.5 font-semibold">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ─────────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-red-500 text-xs font-black uppercase tracking-[0.25em] mb-3">Our Range</p>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Product Categories</h2>
            <p className="text-slate-500 mt-4 text-base max-w-xl mx-auto leading-relaxed">
              Every product engineered to meet the demands of professional garment manufacturing at scale.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map(cat => (
              <Link
                key={cat.id}
                href={`/products#${cat.id}`}
                className="group relative bg-white rounded-3xl p-7 border border-slate-100 shadow-[0_4px_20px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgb(220,38,38,0.1)] hover:border-red-200 transition-all duration-500 hover:-translate-y-2 flex flex-col overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-red-50/0 to-red-50/0 group-hover:from-red-50/60 group-hover:to-transparent transition-all duration-500 rounded-3xl" />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200/80 flex items-center justify-center text-3xl mb-5 group-hover:scale-110 group-hover:border-red-200 transition-all duration-500 shadow-sm">
                    {cat.icon}
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 mb-2 group-hover:text-red-600 transition-colors">{cat.name}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-5 flex-grow">{cat.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 bg-slate-100 group-hover:bg-red-50 group-hover:text-red-500 px-3 py-1 rounded-full transition-colors">
                      {cat.count} products
                    </span>
                    <span className="text-red-500 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0 text-sm font-bold">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── MATERIALS ──────────────────────────────────────────────────── */}
      <section className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[50%] h-[60%] bg-red-900/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-[40%] h-[50%] bg-blue-900/10 blur-[100px] rounded-full" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-red-400 text-xs font-black uppercase tracking-[0.25em] mb-3">Material Options</p>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Engineered for Excellence</h2>
            <p className="text-slate-400 mt-4 text-base max-w-xl mx-auto leading-relaxed">
              Three material grades crafted for every application — from high-volume everyday stitching to luxury bridal couture.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MATERIAL_DATA.map(mat => (
              <div
                key={mat.name}
                className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${mat.gradient} p-8 group hover:-translate-y-1 transition-all duration-300 shadow-2xl ${mat.glow}`}
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-16 -mt-16 group-hover:scale-125 transition-transform duration-500" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full -ml-10 -mb-10" />
                <div className="relative z-10">
                  <div className={`inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.15em] text-white/80 mb-6`}>
                    <span className={`w-2 h-2 rounded-full ${mat.dot}`} />
                    {mat.tagline}
                  </div>
                  <h3 className="text-3xl font-black text-white mb-4 tracking-tight">{mat.name}</h3>
                  <p className="text-white/70 leading-relaxed mb-6 text-sm">{mat.desc}</p>
                  <div>
                    <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-2.5">Best for</p>
                    <div className="flex flex-wrap gap-2">
                      {mat.uses.map(use => (
                        <span key={use} className="text-xs font-semibold text-white/80 bg-white/10 border border-white/10 px-3 py-1 rounded-full">
                          {use}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ──────────────────────────────────────────── */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {featuredCategories.map((cat, idx) => {
            const products = PRODUCTS.filter(p => p.category === cat.id).slice(0, 4);
            return (
              <div key={cat.id} id={cat.id} className={idx !== 0 ? 'mt-20 pt-20 border-t border-slate-200/70' : ''}>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4">
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="text-xl">{cat.icon}</span>
                      <p className="text-red-500 text-xs font-black uppercase tracking-[0.2em]">Featured Collection</p>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">{cat.name}</h2>
                  </div>
                  <Link
                    href={`/products#${cat.id}`}
                    className="hidden sm:inline-flex items-center gap-2 text-sm font-bold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-5 py-2.5 rounded-full transition-colors"
                  >
                    View all {cat.count} products →
                  </Link>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {products.map(product => (
                    <Link
                      key={product.id}
                      href={`/products/${product.id}`}
                      className="group bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-[0_2px_12px_rgb(0,0,0,0.04)] hover:shadow-2xl hover:shadow-slate-200/80 hover:border-red-100 transition-all duration-400 flex flex-col hover:-translate-y-1.5"
                    >
                      <div className="aspect-square bg-gradient-to-br from-slate-50 to-slate-100 relative overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          className="w-full h-full object-cover mix-blend-multiply group-hover:scale-108 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                      <div className="p-4 flex flex-col flex-grow">
                        <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-red-600 transition-colors mb-3 flex-grow">
                          {product.name}
                        </h3>
                        <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-50">
                          {product.material ? (
                            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                              product.material === 'Iron'  ? 'bg-slate-100 text-slate-600' :
                              product.material === 'Steel' ? 'bg-blue-50 text-blue-700' :
                              'bg-yellow-50 text-yellow-700'
                            }`}>
                              {product.material}
                            </span>
                          ) : <span />}
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 group-hover:bg-green-500 group-hover:text-white px-2.5 py-1 rounded-full transition-colors">
                            <WaIcon size="sm" /> Order
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="mt-6 sm:hidden">
                  <Link
                    href={`/products#${cat.id}`}
                    className="flex items-center justify-center gap-2 w-full border-2 border-slate-200 text-slate-700 font-bold px-6 py-3.5 rounded-xl text-sm hover:bg-slate-50 hover:border-red-200 hover:text-red-600 transition-all"
                  >
                    View all {cat.name}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── WHY US ─────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-red-500 text-xs font-black uppercase tracking-[0.25em] mb-3">Why Choose Us</p>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">The MI Stitch Difference</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                ),
                title: 'Direct from Manufacturer',
                desc: 'No middlemen. We manufacture and distribute directly, ensuring consistent quality and competitive wholesale pricing on every order.',
                tag: 'No Middlemen',
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: 'Uncompromised Quality',
                desc: 'Over 60 precision-engineered products across 4 categories and 3 material grades — Iron, Steel, and Brass — to meet every tailoring standard.',
                tag: '60+ SKUs',
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                ),
                title: 'Seamless Bulk Ordering',
                desc: 'Built for garment manufacturers, retailers, and distributors. Quick WhatsApp ordering with transparent wholesale pricing and prompt dispatch.',
                tag: 'Wholesale',
              },
            ].map((item, idx) => (
              <div key={idx} className="group relative bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:border-red-100 hover:bg-white hover:shadow-xl hover:shadow-red-50/50 transition-all duration-400">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 group-hover:border-red-200 group-hover:bg-red-600 group-hover:text-white text-slate-600 flex items-center justify-center transition-all duration-300 shadow-sm">
                    {item.icon}
                  </div>
                  <span className="text-xs font-bold text-slate-400 bg-white border border-slate-200 px-3 py-1 rounded-full">{item.tag}</span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────────────── */}
      <section className="relative py-28 bg-gradient-to-br from-red-950 via-red-900 to-slate-950 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-red-600/15 blur-[120px] rounded-full" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-red-300 text-xs font-black uppercase tracking-[0.25em] mb-5">Get Started</p>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight leading-tight">
            Ready to Upgrade<br className="hidden md:block" /> Your Inventory?
          </h2>
          <p className="text-slate-300/80 text-lg mb-12 font-light max-w-xl mx-auto leading-relaxed">
            Message us on WhatsApp with your requirements. Our team will respond with wholesale pricing and dispatch details.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={WA_GENERAL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-400 text-white font-bold px-10 py-5 rounded-full text-base transition-all duration-300 shadow-[0_0_30px_rgba(34,197,94,0.4)] hover:shadow-[0_0_50px_rgba(34,197,94,0.6)] hover:-translate-y-1"
            >
              <WaIcon size="lg" /> Order on WhatsApp
            </a>
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-red-900 font-bold px-10 py-5 rounded-full text-base transition-all duration-300 hover:-translate-y-1"
            >
              Explore Catalogue
            </Link>
          </div>
          <div className="mt-10">
            <a
              href="tel:+918047644107"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm font-medium transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              Or call us: <span className="text-white font-bold">+91 80476 44107</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
