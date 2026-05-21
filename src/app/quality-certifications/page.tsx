import Link from 'next/link';
import EnquiryButton from '../../../components/EnquiryButton';

export const metadata = {
  title: 'Quality Certifications — Jivita Pharma',
  description: 'Jivita Pharma quality certifications and compliance standards. GMP certified manufacturing for premium natural products.',
};

const CERTS = [
  {
    icon: '🏅',
    title: 'GMP Certified',
    subtitle: 'Good Manufacturing Practice',
    desc: 'Our manufacturing facilities comply with GMP guidelines, ensuring consistent product quality, purity, and safety in every batch.',
    color: '#209be9',
  },
  {
    icon: '🌿',
    title: 'ISO 9001:2015',
    subtitle: 'Quality Management System',
    desc: 'Certified quality management system ensuring systematic processes and continuous improvement across all operations.',
    color: '#81c408',
  },
  {
    icon: '🔬',
    title: 'Lab Tested',
    subtitle: 'Third-Party Quality Testing',
    desc: 'All products undergo rigorous third-party laboratory testing to verify purity, potency, and absence of harmful substances.',
    color: '#209be9',
  },
  {
    icon: '🌱',
    title: '100% Natural',
    subtitle: 'Natural Ingredient Sourcing',
    desc: 'We source only the finest natural and organic ingredients from trusted suppliers, free from harmful chemicals and additives.',
    color: '#81c408',
  },
  {
    icon: '🛡️',
    title: 'Dermatologically Tested',
    subtitle: 'Skin Safety Certified',
    desc: 'Our formulations are dermatologically tested and proven safe for all skin types including sensitive skin.',
    color: '#209be9',
  },
  {
    icon: '♻️',
    title: 'Eco-Friendly',
    subtitle: 'Sustainable Manufacturing',
    desc: 'Committed to environmentally responsible manufacturing with minimal waste and sustainable packaging choices.',
    color: '#81c408',
  },
];

const STATS = [
  { number: '500+', label: 'Products' },
  { number: '10+', label: 'Certifications' },
  { number: '1000+', label: 'Happy Customers' },
  { number: '5+', label: 'Years Experience' },
];

export default function QualityPage() {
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
            <span className="text-white">Quality Certifications</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-3">Quality Certifications</h1>
          <p className="text-white/85 text-base max-w-xl">Our commitment to the highest standards of quality, safety, and purity.</p>
        </div>
      </div>

      {/* Stats */}
      <section className="py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {STATS.map(s => (
              <div key={s.label}>
                <div className="text-4xl font-black text-[#209be9] mb-1">{s.number}</div>
                <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="sec-py">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#209be9] text-xs font-black uppercase tracking-[0.22em] mb-2">Our Standards</p>
            <h2 className="sec-title">Certifications &amp; Compliance</h2>
            <p className="sec-sub">Every product we make meets strict quality benchmarks — from sourcing to packaging.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CERTS.map(c => (
              <div key={c.title} className="bg-white border border-gray-100 rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl mb-4">{c.icon}</div>
                <h3 className="font-extrabold text-[#292929] text-lg mb-0.5">{c.title}</h3>
                <p className="text-xs font-bold uppercase tracking-wide mb-3" style={{ color: c.color }}>{c.subtitle}</p>
                <p className="text-sm text-gray-500 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Promise */}
      <section className="sec-py bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="sec-title mb-4">Our Quality Promise</h2>
          <p className="text-gray-600 leading-relaxed mb-8 text-base">
            At Jivita Pharma, quality is not just a checklist — it is embedded in every step of our process. From selecting premium raw materials to final packaging, we maintain rigorous standards so you receive products that truly deliver results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <EnquiryButton className="btn-jivita-green">Send Enquiry</EnquiryButton>
            <Link href="/products" className="btn-jivita-blue">Browse Products</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
