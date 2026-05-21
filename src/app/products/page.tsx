import { getProducts, getCategories } from '../../../lib/woocommerce';
import ProductsClient from './ProductsClient';

export const metadata = {
  title: 'Products — Jivita Pharma',
  description: 'Browse our complete pharmaceutical product catalogue. Quality medicines and healthcare products for distributors and professionals across India.',
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  const [products, categories] = await Promise.all([
    getProducts({ per_page: 100 }),
    getCategories(),
  ]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page header */}
      <div className="relative bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-[30%] -right-[10%] w-[60%] h-[70%] rounded-full bg-blue-400/20 blur-[120px]" />
          <div className="absolute -bottom-[20%] -left-[5%] w-[40%] h-[50%] rounded-full bg-indigo-700/20 blur-[100px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <p className="text-cyan-300 text-xs font-black uppercase tracking-[0.25em] mb-3">Browse</p>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">
            Product Catalogue
          </h1>
          <p className="text-blue-200/70 text-base md:text-lg max-w-lg leading-relaxed">
            {products.length > 0
              ? `${products.length}+ pharmaceutical products. Click any card to send an enquiry.`
              : 'Quality pharmaceutical products for healthcare professionals across India.'}
          </p>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 text-center">
          <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-700 mb-3">Products Coming Soon</h2>
          <p className="text-slate-500 max-w-md mx-auto text-sm leading-relaxed">
            Our product catalogue is being set up. Please check back soon or send us an enquiry for your requirements.
          </p>
        </div>
      ) : (
        <ProductsClient
          products={products}
          categories={categories}
          initialCategory={category}
        />
      )}
    </div>
  );
}
