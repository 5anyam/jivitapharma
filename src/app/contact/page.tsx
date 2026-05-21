import EnquiryButton from '../../../components/EnquiryButton';

export const metadata = {
  title: 'Contact — Jivita Pharma',
  description: 'Get in touch with Jivita Pharma for product enquiries, bulk orders, and pricing information.',
};

const WA_NUMBER = process.env.NEXT_PUBLIC_WA_PHONE ?? '91XXXXXXXXXX';
const WA_URL = `https://api.whatsapp.com/send/?phone=${WA_NUMBER}&text=${encodeURIComponent('Hi Jivita Pharma, I would like to enquire about your products.')}&type=phone_number&app_absent=0`;

const STEPS = [
  { step: '01', title: 'Browse the Catalogue', desc: 'Visit our Products page and find the medicines or healthcare products you need.' },
  { step: '02', title: 'Click Enquire Now', desc: 'Click the "Enquire Now" button on any product to open the enquiry form.' },
  { step: '03', title: 'Share Your Details', desc: 'Enter your name and phone number. Our team will call you back promptly.' },
  { step: '04', title: 'Get Pricing & Supply', desc: "We'll confirm pricing, availability, and arrange supply at your location." },
];

export default function ContactPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-900 to-indigo-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-cyan-300 text-xs font-black uppercase tracking-[0.25em] mb-3">Get in Touch</p>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight">Contact Us</h1>
        </div>
      </div>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">

            {/* Left: contact info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-black text-slate-900 mb-3">We'd love to hear from you</h2>
                <p className="text-slate-600 leading-relaxed">
                  Whether you're looking to place a bulk order, enquire about a specific product, or need pricing information — reach out using any of the options below. We respond promptly during business hours.
                </p>
              </div>

              {/* Enquiry form card */}
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8">
                <div className="flex items-start gap-5">
                  <div className="bg-blue-600 text-white rounded-full w-14 h-14 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-600/20">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-extrabold text-slate-900 mb-1">Online Enquiry (Preferred)</h3>
                    <p className="text-slate-600 text-sm mb-4">
                      Fill in your name and phone number — we'll call you back within 24 hours with pricing and availability.
                    </p>
                    <EnquiryButton className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-full transition-colors text-sm shadow-md shadow-blue-500/20">
                      Send Enquiry
                    </EnquiryButton>
                  </div>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="bg-green-50 border border-green-200 rounded-2xl p-7 flex items-start gap-5">
                <div className="bg-green-500 text-white rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 mb-1">WhatsApp</h3>
                  <p className="text-slate-600 text-sm mb-3">Send your enquiry directly on WhatsApp.</p>
                  <a
                    href={WA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-5 py-2.5 rounded-full transition-colors text-sm"
                  >
                    Open WhatsApp
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="bg-slate-50 rounded-2xl p-7 flex items-start gap-5">
                <div className="bg-blue-100 text-blue-600 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 mb-1">Serving PAN India</h3>
                  <p className="text-sm text-slate-500">Distribution across hospitals, pharmacies, and distributors throughout India.</p>
                </div>
              </div>
            </div>

            {/* Right: how to order */}
            <div>
              <h2 className="text-2xl font-black text-slate-900 mb-8">How to Place an Enquiry</h2>
              <div className="space-y-6">
                {STEPS.map(s => (
                  <div key={s.step} className="flex gap-5">
                    <div className="text-3xl font-black text-blue-200 w-12 flex-shrink-0">{s.step}</div>
                    <div className="pt-1">
                      <h3 className="font-extrabold text-slate-900 mb-1">{s.title}</h3>
                      <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 bg-gradient-to-br from-blue-700 to-indigo-800 rounded-2xl p-8 text-white text-center">
                <h3 className="text-xl font-black mb-3">Ready to Enquire?</h3>
                <p className="text-blue-100 text-sm mb-6 leading-relaxed">Send your enquiry now and we'll get back to you within 24 hours.</p>
                <EnquiryButton className="inline-flex items-center gap-2 bg-white text-blue-900 hover:bg-blue-50 font-bold px-8 py-3.5 rounded-full transition-colors shadow-lg">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  Send Enquiry Now
                </EnquiryButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
