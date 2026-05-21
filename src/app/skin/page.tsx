import Link from 'next/link';
import { getProducts, type WCProduct } from '../../../lib/woocommerce';
import EnquiryButton from '../../../components/EnquiryButton';

export const metadata = {
  title: 'Skin Care Products — Jivita Pharma',
  description: 'Explore premium natural skin care products from Jivita Pharma. Cleansers, moisturizers, serums, and more.',
};

const BASE = 'https://jivitapharma.co.in/jivitapharma.co.in/assets/upload';

const SKIN_BENEFITS = [
  { icon: '🌿', title: 'Natural Ingredients', desc: 'Formulated with 100% natural botanical extracts.' },
  { icon: '✨', title: 'Radiant Glow', desc: 'Achieve healthy, glowing skin with daily use.' },
  { icon: '🛡️', title: 'Dermatologist Tested', desc: 'Safe and tested formulas suitable for all skin types.' },
  { icon: '💧', title: 'Deep Hydration', desc: 'Long-lasting moisture for soft, supple skin.' },
];

function ProductCard({ product }: { product: WCProduct }) {
  const img = product.images[0]?.src;
  return (
    <div className="product-card bg-white rounded-xl border border-gray-100 overflow-hidden text-center">
      <Link href={`/products/${product.id}`}>
        <div className="overflow-hidden">
          {img ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={img} alt={product.name} loading="lazy" className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-500" />
          ) : (
            <div className="w-full aspect-square bg-gray-50 flex items-center justify-center">
              <span className="text-4xl">🧴</span>
            </div>
          )}
        </div>
      </Link>
      <div className="p-4">
        <Link href={`/products/${product.id}`}>
          <h3 className="font-bold text-[#292929] text-sm leading-snug mb-3 line-clamp-2 hover:text-[#209be9] transition-colors">
            {product.name}
          </h3>
        </Link>
        <EnquiryButton productId={product.id} productName={product.name} className="btn-jivita-green text-xs px-4 py-2">
          Enquire Now
        </EnquiryButton>
      </div>
    </div>
  );
}

export default async function SkinPage() {
  const products = await getProducts({ category: 'skin', per_page: 12 }).catch(() => []);

  return (
    <div className="bg-white">
      {/* Header */}
      <div
        className="py-16 text-white"
        style={{ background: 'linear-gradient(242deg, rgba(228,95,90,1) 0%, rgba(32,155,233,1) 59%, rgba(32,155,233,1) 80%)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-white/70 mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">›</span>
            <span className="text-white">Skin Care</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-3">Skin Care</h1>
          <p className="text-white/85 text-base max-w-xl">Natural and premium skin care products for healthy, radiant skin every day.</p>
        </div>
      </div>

      {/* Hero image */}
      <div className="w-full overflow-hidden" style={{ maxHeight: 380 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${BASE}/pages/category/cover/1716181907.jpg`}
          alt="Skin Care"
          className="w-full object-cover"
          style={{ maxHeight: 380 }}
        />
      </div>

      {/* Benefits */}
      <section className="py-14 bg-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {SKIN_BENEFITS.map(b => (
              <div key={b.title} className="text-center p-5 bg-white rounded-xl shadow-sm">
                <div className="text-4xl mb-3">{b.icon}</div>
                <h3 className="font-extrabold text-[#292929] text-sm mb-1">{b.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="sec-py bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="sec-title">Skin Care Products</h2>
            <p className="sec-sub">Premium natural formulations for all skin types.</p>
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {products.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className="text-center py-16 text-gray-500">
              <div className="text-6xl mb-4">🧴</div>
              <p className="text-lg font-semibold mb-2">Skin Care Products Coming Soon</p>
              <p className="text-sm mb-6">Our skin care range is being updated. Please check back shortly.</p>
              <Link href="/products" className="btn-jivita-blue">View All Products</Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
