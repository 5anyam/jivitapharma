import { WA_GENERAL } from '../../../lib/products';

export const metadata = {
  title: 'Contact — MI Stitch by KISSAN',
  description: 'Get in touch with MI Stitch by KISSAN for product enquiries, bulk orders, and pricing.',
};

function WaIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <div className="bg-white">
      <div className="bg-red-700 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-red-200 text-sm font-semibold uppercase tracking-widest mb-2">Get in Touch</p>
          <h1 className="text-3xl md:text-5xl font-bold">Contact Us</h1>
        </div>
      </div>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">

            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">We&apos;d love to hear from you</h2>
                <p className="text-gray-600 leading-relaxed">
                  Whether you&apos;re looking to place a bulk order, enquire about a specific product, or need pricing information — reach out to us directly on WhatsApp or call us. We respond quickly during business hours.
                </p>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-2xl p-8">
                <div className="flex items-start gap-5">
                  <div className="bg-green-500 text-white rounded-full w-14 h-14 flex items-center justify-center flex-shrink-0">
                    <WaIcon />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">WhatsApp (Preferred)</h3>
                    <p className="text-gray-600 text-sm mb-4">Send us your order details, product queries, or any questions. Fastest response channel.</p>
                    <a
                      href={WA_GENERAL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-3 rounded-full transition-colors text-sm"
                    >
                      Open WhatsApp Chat
                    </a>
                    <p className="mt-3 text-sm text-gray-500">+91 80476 44107</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-7 flex items-start gap-5">
                <div className="bg-red-100 text-red-600 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Phone</h3>
                  <a href="tel:+918047644107" className="text-red-600 font-semibold hover:underline">+91 80476 44107</a>
                  <p className="text-sm text-gray-500 mt-1">Mon – Sat, 10 AM – 6 PM</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-7 flex items-start gap-5">
                <div className="bg-red-100 text-red-600 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Based in India</h3>
                  <p className="text-sm text-gray-500">Serving garment manufacturers and tailors pan-India.</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-8">How to Place an Order</h2>
              <div className="space-y-6">
                {[
                  { step: '01', title: 'Browse the Catalogue', desc: 'Go to our Products page and find the items you need. Note down the product name and SKU.' },
                  { step: '02', title: 'Open WhatsApp', desc: 'Click the "Order" button on any product, or use the WhatsApp button to start a chat.' },
                  { step: '03', title: 'Share Your Requirements', desc: "Tell us the product name, SKU, quantity, and your delivery location." },
                  { step: '04', title: 'Confirm & Receive', desc: "We'll confirm the price and availability. Once confirmed, we dispatch your order." },
                ].map(s => (
                  <div key={s.step} className="flex gap-5">
                    <div className="text-3xl font-bold text-red-200 w-12 flex-shrink-0">{s.step}</div>
                    <div className="pt-1">
                      <h3 className="font-bold text-gray-900 mb-1">{s.title}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 bg-red-700 rounded-2xl p-8 text-white text-center">
                <h3 className="text-xl font-bold mb-3">Ready to Order?</h3>
                <p className="text-red-100 text-sm mb-6">Message us now and we&apos;ll get back to you within the hour.</p>
                <a
                  href={WA_GENERAL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-3.5 rounded-full transition-colors"
                >
                  <WaIcon /> Start WhatsApp Chat
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
