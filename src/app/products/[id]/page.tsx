import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getProduct, getProducts } from '../../../../lib/woocommerce';
import EnquiryButton from '../../../../components/EnquiryButton';

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(Number(id));
  if (!product) notFound();

  const img = product.images[0]?.src;
  const category = product.categories[0];

  const related = category
    ? await getProducts({ category: category.id, per_page: 8 })
    : [];
  const relatedFiltered = related.filter(p => p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <nav className="flex items-center gap-1.5 text-sm text-slate-400 flex-wrap">
            <Link href="/" className="hover:text-blue-600 transition-colors font-medium">Home</Link>
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link href="/products" className="hover:text-blue-600 transition-colors font-medium">Products</Link>
            {category && (
              <>
                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <Link
                  href={`/products?category=${category.slug}`}
                  className="hover:text-blue-600 transition-colors font-medium"
                >
                  {category.name}
                </Link>
              </>
            )}
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-slate-800 font-semibold truncate max-w-[200px]">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">

        {/* Product card */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">

            {/* Image panel */}
            <div className="relative bg-gradient-to-br from-slate-50 to-blue-50/30 min-h-[320px] md:min-h-[520px] flex items-center justify-center p-10 md:p-16">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/40 via-transparent to-transparent" />
              {img ? (
                <img
                  src={img}
                  alt={product.name}
                  className="relative z-10 max-w-full max-h-[260px] md:max-h-[380px] w-auto object-contain drop-shadow-2xl"
                />
              ) : (
                <div className="relative z-10 w-48 h-48 flex items-center justify-center">
                  <svg className="w-full h-full text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
              {category && (
                <div className="absolute top-4 left-4 z-20">
                  <span className="inline-flex items-center gap-1.5 bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg shadow-blue-600/30">
                    {category.name}
                  </span>
                </div>
              )}
            </div>

            {/* Details panel */}
            <div className="p-8 md:p-12 flex flex-col justify-center gap-6">

              {/* SKU */}
              {product.sku && (
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  SKU: {product.sku}
                </p>
              )}

              {/* Name */}
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight tracking-tight">
                {product.name}
              </h1>

              {/* Short description */}
              {product.short_description && (
                <div
                  className="text-slate-600 text-sm leading-relaxed prose prose-sm max-w-none"
                  dangerouslySetInnerHTML={{ __html: product.short_description }}
                />
              )}

              {/* Notice */}
              <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-2xl border border-blue-100">
                <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="text-sm font-bold text-blue-800">B2B / Bulk Enquiry</p>
                  <p className="text-xs text-blue-700 mt-0.5 leading-relaxed">
                    For pricing, availability, and minimum order details — send us an enquiry and our team will respond promptly.
                  </p>
                </div>
              </div>

              {/* CTA */}
              <div className="space-y-3">
                <EnquiryButton
                  productId={product.id}
                  productName={product.name}
                  className="group inline-flex items-center justify-center gap-3 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-5 rounded-2xl text-lg transition-all duration-300 shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5"
                >
                  <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  Send Enquiry
                </EnquiryButton>
                <p className="text-center text-xs text-slate-400">
                  Name & phone required · We respond within 24 hours
                </p>
              </div>

              {/* Back */}
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors self-start"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Products
              </Link>
            </div>
          </div>

          {/* Full description */}
          {product.description && (
            <div className="border-t border-slate-100 p-8 md:p-12">
              <h2 className="text-lg font-extrabold text-slate-900 mb-4">Product Details</h2>
              <div
                className="prose prose-slate prose-sm max-w-none text-slate-600"
                dangerouslySetInnerHTML={{ __html: product.description }}
              />
            </div>
          )}
        </div>

        {/* Related Products */}
        {relatedFiltered.length > 0 && (
          <div className="mt-14">
            <div className="flex items-center justify-between mb-7">
              <div>
                <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">More Products</p>
                <h2 className="text-2xl font-extrabold text-slate-900">
                  More in {category?.name ?? 'this Category'}
                </h2>
              </div>
              <Link
                href={`/products?category=${category?.slug ?? ''}`}
                className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-full transition-colors"
              >
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
              {relatedFiltered.map(rel => {
                const relImg = rel.images[0]?.src;
                return (
                  <Link
                    key={rel.id}
                    href={`/products/${rel.id}`}
                    className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-slate-200/60 hover:border-blue-100 transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="aspect-square bg-gradient-to-br from-slate-50 to-blue-50/20 overflow-hidden">
                      {relImg ? (
                        <img
                          src={relImg}
                          alt={rel.name}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <svg className="w-12 h-12 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-blue-700 transition-colors mb-2">
                        {rel.name}
                      </h3>
                      <span className="text-xs text-blue-500 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                        View details →
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
