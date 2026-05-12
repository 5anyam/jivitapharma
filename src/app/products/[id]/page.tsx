import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PRODUCTS, CATEGORIES } from '../../../../lib/products';

export function generateStaticParams() {
  return PRODUCTS.map(p => ({ id: String(p.id) }));
}

const WA_PATH = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z';

const MATERIAL_STYLES = {
  Iron:  { bg: 'bg-slate-100',   text: 'text-slate-700',  dot: 'bg-slate-500'  },
  Steel: { bg: 'bg-blue-50',     text: 'text-blue-700',   dot: 'bg-blue-500'   },
  Brass: { bg: 'bg-yellow-50',   text: 'text-yellow-700', dot: 'bg-yellow-500' },
} as const;

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = PRODUCTS.find(p => p.id === Number(id));
  if (!product) notFound();

  const category = CATEGORIES.find(c => c.id === product.category);
  const related = PRODUCTS.filter(
    p => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const matStyle = product.material ? MATERIAL_STYLES[product.material] : null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <nav className="flex items-center gap-1.5 text-sm text-gray-400 flex-wrap">
            <Link href="/" className="hover:text-red-600 transition-colors font-medium">Home</Link>
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <Link href="/products" className="hover:text-red-600 transition-colors font-medium">Products</Link>
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <Link href={`/products#${product.category}`} className="hover:text-red-600 transition-colors font-medium">{category?.name}</Link>
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <span className="text-gray-800 font-semibold truncate max-w-[200px]">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">

        {/* Main product card */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">

            {/* Image panel */}
            <div className="relative bg-gradient-to-br from-slate-50 to-slate-100 min-h-[320px] md:min-h-[520px] flex items-center justify-center p-10 md:p-16">
              <div className="absolute inset-0 bg-gradient-to-br from-red-50/40 via-transparent to-transparent" />
              <img
                src={product.image}
                alt={product.name}
                className="relative z-10 max-w-full max-h-[260px] md:max-h-[380px] w-auto object-contain mix-blend-multiply drop-shadow-2xl"
              />
              <div className="absolute top-4 left-4 z-20">
                <span className="inline-flex items-center gap-1.5 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg shadow-red-600/30">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                  Wholesale Only
                </span>
              </div>
            </div>

            {/* Details panel */}
            <div className="p-8 md:p-12 flex flex-col justify-center gap-6">

              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2">
                {category && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 bg-red-50 border border-red-100 px-3 py-1.5 rounded-full">
                    <span>{category.icon}</span>
                    {category.name}
                  </span>
                )}
                {matStyle && product.material && (
                  <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border ${matStyle.bg} ${matStyle.text} border-transparent`}>
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${matStyle.dot}`} />
                    {product.material}
                  </span>
                )}
              </div>

              {/* Product name */}
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight tracking-tight">
                {product.name}
              </h1>

              {/* Pack size */}
              {product.price !== undefined && (
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center flex-shrink-0 shadow-sm">
                    <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-0.5">Pack Size</p>
                    <p className="text-xl font-bold text-slate-900">
                      {product.price} <span className="text-base font-semibold text-slate-500">pcs per pouch</span>
                    </p>
                  </div>
                </div>
              )}

              {/* Wholesale notice */}
              <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-2xl border border-amber-100">
                <svg className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="text-sm font-bold text-amber-800">B2B / Wholesale Orders Only</p>
                  <p className="text-xs text-amber-700 mt-0.5 leading-relaxed">
                    We supply to garment manufacturers, retailers &amp; distributors. Contact us for bulk pricing and minimum order details.
                  </p>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className="space-y-3">
                <a
                  href={product.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-3 w-full bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-5 rounded-2xl text-lg transition-all duration-300 shadow-xl shadow-green-500/25 hover:shadow-green-500/40 hover:-translate-y-0.5"
                >
                  <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d={WA_PATH} />
                  </svg>
                  Enquire on WhatsApp
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
                <p className="text-center text-xs text-gray-400">
                  Pricing shared on enquiry · No online checkout
                </p>
              </div>

              {/* Back link */}
              <Link
                href={`/products#${product.category}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-red-600 transition-colors self-start"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to {category?.name}
              </Link>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-14">
            <div className="flex items-center justify-between mb-7">
              <div>
                <p className="text-xs font-bold text-red-500 uppercase tracking-widest mb-1">More Products</p>
                <h2 className="text-2xl font-extrabold text-gray-900">More in {category?.name}</h2>
              </div>
              <Link
                href={`/products#${product.category}`}
                className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-4 py-2 rounded-full transition-colors"
              >
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
              {related.map(rel => (
                <Link
                  key={rel.id}
                  href={`/products/${rel.id}`}
                  className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-gray-200/60 hover:border-red-100 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
                    <img
                      src={rel.image}
                      alt={rel.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 mix-blend-multiply"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-bold text-gray-900 leading-snug line-clamp-2 group-hover:text-red-600 transition-colors mb-2">
                      {rel.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      {rel.material && (
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          rel.material === 'Iron' ? 'bg-slate-100 text-slate-600' :
                          rel.material === 'Steel' ? 'bg-blue-50 text-blue-700' :
                          'bg-yellow-50 text-yellow-700'
                        }`}>
                          {rel.material}
                        </span>
                      )}
                      <span className="text-xs text-red-500 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                        View →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
