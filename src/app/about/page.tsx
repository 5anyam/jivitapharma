import EnquiryButton from '../../../components/EnquiryButton';

export const metadata = {
  title: 'About — Jivita Pharma',
  description: 'Jivita Pharma — your trusted pharmaceutical partner. Quality medicines and healthcare products for healthcare professionals across India.',
};

const STATS = [
  { number: '500+', label: 'Products in Catalogue' },
  { number: 'GMP', label: 'Certified Manufacturing' },
  { number: 'PAN', label: 'India Distribution' },
  { number: 'B2B', label: 'Wholesale Supply' },
];

const VALUES = [
  {
    icon: '🎯',
    title: 'Quality First',
    desc: 'Every product meets stringent quality standards. GMP-certified manufacturing ensures consistency and safety across every batch.',
  },
  {
    icon: '🤝',
    title: 'Trusted Partnerships',
    desc: 'We build long-term relationships with distributors, hospitals, and pharmacies — offering dedicated support and competitive pricing.',
  },
  {
    icon: '🚀',
    title: 'Wide Portfolio',
    desc: 'Extensive range across multiple therapeutic categories — making us a one-stop pharmaceutical procurement partner.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-900 to-indigo-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-cyan-300 text-xs font-black uppercase tracking-[0.25em] mb-3">Our Story</p>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight">About Jivita Pharma</h1>
        </div>
      </div>

      {/* Who we are */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-blue-600 text-xs font-black uppercase tracking-[0.25em] mb-4">Who We Are</p>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 leading-snug tracking-tight">
                Your Trusted Pharmaceutical Partner in India
              </h2>
              <p className="text-slate-600 leading-relaxed mb-5">
                Jivita Pharma is a dedicated pharmaceutical company committed to delivering high-quality medicines and healthcare products to distributors, hospitals, clinics, and pharmacies across India.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                Our products are manufactured under strict GMP guidelines, ensuring every item meets national pharmaceutical standards. With a wide portfolio spanning multiple therapeutic categories, we are your reliable, single-source pharmaceutical partner.
              </p>
              <EnquiryButton className="inline-flex items-center gap-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold px-7 py-3.5 rounded-full transition-colors shadow-lg shadow-blue-500/25">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Send an Enquiry
              </EnquiryButton>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-10 space-y-6 border border-blue-100">
              {STATS.map(stat => (
                <div
                  key={stat.label}
                  className="flex items-center gap-5 border-b border-blue-100 pb-6 last:border-0 last:pb-0"
                >
                  <div className="text-3xl font-black text-blue-700 w-20 flex-shrink-0">{stat.number}</div>
                  <div className="text-slate-700 font-semibold">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-blue-600 text-xs font-black uppercase tracking-[0.25em] mb-3">Our Principles</p>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Our Commitment to You</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {VALUES.map(v => (
              <div key={v.title} className="text-center bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-lg hover:border-blue-100 transition-all">
                <div className="text-5xl mb-5">{v.icon}</div>
                <h3 className="text-lg font-extrabold text-slate-900 mb-3">{v.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-indigo-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-5 tracking-tight">
            Ready to Partner with Us?
          </h2>
          <p className="text-blue-200/80 mb-8 max-w-xl mx-auto leading-relaxed">
            Whether you're a distributor, hospital, or pharmacy — we'd love to work with you. Send us your requirements today.
          </p>
          <EnquiryButton className="inline-flex items-center gap-2.5 bg-white text-blue-900 hover:bg-blue-50 font-bold px-10 py-4 rounded-full transition-all shadow-xl hover:-translate-y-0.5">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Get in Touch
          </EnquiryButton>
        </div>
      </section>
    </div>
  );
}
