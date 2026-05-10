import Link from 'next/link';
import { CATEGORIES, WA_GENERAL } from '../../../lib/products';

export const metadata = {
  title: 'About — MI Stitch by KISSAN',
  description: 'MI Stitch by KISSAN — manufacturers and distributors of premium tailoring accessories in India.',
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      <div className="bg-red-700 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-red-200 text-sm font-semibold uppercase tracking-widest mb-2">Our Story</p>
          <h1 className="text-3xl md:text-5xl font-bold">About MI Stitch</h1>
        </div>
      </div>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-red-600 text-sm font-semibold uppercase tracking-widest mb-3">Who We Are</p>
              <h2 className="text-3xl font-bold text-gray-900 mb-6 leading-snug">
                Crafting Precision Accessories for India&apos;s Tailoring Industry
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                MI Stitch is a brand by KISSAN — a trusted name in the tailoring accessories industry. We manufacture and distribute a wide range of dress hooks, hook &amp; eye sets, dress eyes, and tailoring tapes used by garment manufacturers, boutiques, and tailors across India.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Our products span three material grades — Iron, Stainless Steel, and Brass — giving buyers the flexibility to choose based on end-use, budget, and garment type. From everyday salwar kameez closures to premium bridal lehenga hooks, we have the right accessory for every need.
              </p>
              <a
                href={WA_GENERAL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-7 py-3.5 rounded-full transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Talk to Us on WhatsApp
              </a>
            </div>
            <div className="bg-red-50 rounded-2xl p-10 space-y-6">
              {[
                { number: '60+',  label: 'Products in Catalogue' },
                { number: '4',    label: 'Product Categories' },
                { number: '3',    label: 'Material Grades (Iron, Steel, Brass)' },
                { number: 'B2B',  label: 'Wholesale & Bulk Ordering' },
              ].map(stat => (
                <div key={stat.label} className="flex items-center gap-5 border-b border-red-100 pb-6 last:border-0 last:pb-0">
                  <div className="text-3xl font-bold text-red-700 w-20 flex-shrink-0">{stat.number}</div>
                  <div className="text-gray-700 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900">What We Offer</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map(cat => (
              <Link
                key={cat.id}
                href={`/products#${cat.id}`}
                className="bg-white rounded-xl border border-gray-200 p-7 hover:border-red-400 hover:shadow-md transition-all text-center group"
              >
                <div className="text-4xl mb-4">{cat.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-red-600 transition-colors">{cat.name}</h3>
                <p className="text-sm text-gray-500">{cat.count} products</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900">Our Commitment</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { icon: '🎯', title: 'Quality First', desc: 'Every product meets consistent quality standards across batches, ensuring you get the same reliable product every time.' },
              { icon: '🤝', title: 'Reliable Partnership', desc: 'We work with garment manufacturers, distributors, and tailoring shops — offering personalised support and bulk pricing.' },
              { icon: '🚀', title: 'Wide Range', desc: 'With 60+ SKUs across 4 categories, we are a one-stop shop for tailoring accessories — reducing your procurement complexity.' },
            ].map(v => (
              <div key={v.title} className="text-center">
                <div className="text-5xl mb-5">{v.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
