import Link from 'next/link';
import { getProducts, type WCProduct } from '../../lib/woocommerce';
import EnquiryButton from '../../components/EnquiryButton';

/* ── Static data ───────────────────────────────────────────────────── */

const SEGMENTS = [
  { icon: '🧴', label: 'Skin Care',      href: '/skin',     desc: 'Moisturizers, serums, face wash, sunscreens & specialized skin treatments', bg: '#e8f0fc', accent: '#1a5fd1' },
  { icon: '💆', label: 'Hair Care',      href: '/hair',     desc: 'Shampoos, conditioners, hair oils, serums & scalp treatment formulations',  bg: '#e8f8ef', accent: '#1faa5e' },
  { icon: '🛁', label: 'Body Care',      href: '/body',     desc: 'Body lotions, scrubs, bath gels, deodorants & body butter formulations',     bg: '#e4f5f2', accent: '#0e8c79' },
  { icon: '🌿', label: 'Herbal Range',   href: '/products', desc: 'Ayurvedic formulations, herbal extracts, natural & plant-based products',    bg: '#fef3dc', accent: '#e6930a' },
  { icon: '👶', label: 'Baby Care',      href: '/products', desc: 'Gentle, hypoallergenic baby lotions, shampoos, oils & powder formulations',  bg: '#fce7f3', accent: '#be185d' },
  { icon: '💊', label: 'Nutraceuticals', href: '/products', desc: 'Health supplements, vitamins, protein powders & wellness product range',     bg: '#ede9fe', accent: '#7c3aed' },
];

const WHY_US = [
  { icon: '🏭', title: 'State-of-the-Art Facility',  desc: 'Modern GMP-certified plant equipped with the latest technology for consistent, high-quality production.', bg: '#e8f0fc' },
  { icon: '🔬', title: 'R&D Backed Formulations',    desc: 'In-house research team develops innovative, market-ready formulations tailored to your brand requirements.', bg: '#e8f8ef' },
  { icon: '📦', title: 'Custom Packaging & Branding', desc: 'Full-service packaging — bottles, boxes, labels — all customized to your brand identity.', bg: '#e4f5f2' },
  { icon: '🚚', title: 'Pan India Delivery',         desc: 'Reliable logistics network ensuring timely delivery across all 28 states in India.', bg: '#fef3dc' },
];

const PROCESS = [
  { num: '01', title: 'Enquiry & Briefing',    desc: 'Share your product idea, target segment, and quantity requirements with our team.' },
  { num: '02', title: 'Formulation & Sampling', desc: 'Our R&D team develops a custom formulation and sends samples for your approval.' },
  { num: '03', title: 'Manufacturing & QC',    desc: 'Bulk production in our GMP facility with rigorous quality control at every stage.' },
  { num: '04', title: 'Packaging & Dispatch',  desc: 'Custom branded packaging applied and goods dispatched to your location on time.' },
];

const CERTS = [
  { icon: '🏅', label: 'WHO-GMP Certified',  sub: 'World Health Organization' },
  { icon: '📋', label: 'ISO 9001:2015',       sub: 'Quality Management' },
  { icon: '🌿', label: 'Ayush Approved',      sub: 'Ministry of Ayush' },
  { icon: '🔬', label: 'NABL Lab Tested',     sub: 'Accredited Testing' },
  { icon: '🛡️', label: 'FSSAI Certified',    sub: 'Food Safety' },
  { icon: '⚗️', label: 'DCGI Compliant',     sub: 'Drug Controller' },
];

const MARQUEE = [
  'GMP Certified Manufacturing', 'ISO 9001:2015', 'Custom Formulations',
  'Private Label Services', 'Pan India Delivery', 'Herbal & Natural Products',
  'Fast Turnaround', 'Competitive Pricing',
];

/* ── Product card ─────────────────────────────────────────────────── */
function ProductCard({ product }: { product: WCProduct }) {
  const img = product.images[0]?.src;
  return (
    <div className="product-card group" style={{ color: 'var(--navy)' }}>
      <div className="overflow-hidden bg-gray-50" style={{ height: 200 }}>
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img} alt={product.name} loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl" style={{ opacity: 0.25 }}>🧪</div>
        )}
      </div>
      <div className="p-5">
        <Link href={`/products/${product.id}`}>
          <h3 className="font-bold text-sm leading-snug mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        <EnquiryButton productId={product.id} productName={product.name} className="btn-primary text-xs px-5 py-2">
          Get Quote
        </EnquiryButton>
      </div>
    </div>
  );
}

/* ── Page ─────────────────────────────────────────────────────────── */
export default async function HomePage() {
  const products = await getProducts({ per_page: 8 }).catch(() => []);

  return (
    <div>

      {/* ══ HERO ════════════════════════════════════════════════════════ */}
      <section style={{ background: '#0d1f3c', color: '#ffffff', minHeight: 580 }}
        className="relative overflow-hidden flex items-center">
        {/* Grid pattern */}
        <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.04 }}>
          <svg width="100%" height="100%">
            <defs>
              <pattern id="g" width="48" height="48" patternUnits="userSpaceOnUse">
                <path d="M 48 0 L 0 0 0 48" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#g)" />
          </svg>
        </div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(26,95,209,0.18) 0%, transparent 70%)', transform: 'translate(25%,-25%)' }} />
        <div className="absolute bottom-0 left-0 w-[380px] h-[380px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(31,170,94,0.12) 0%, transparent 70%)', transform: 'translate(-30%,30%)' }} />

        <div className="container relative z-10 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest rounded-full px-4 py-2 mb-6"
                style={{ background: 'rgba(87,217,154,0.12)', color: '#57d99a', border: '1px solid rgba(87,217,154,0.25)' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Third Party Manufacturing
              </div>
              <h1 className="text-4xl md:text-5xl xl:text-[56px] font-black leading-[1.1] mb-6"
                style={{ color: '#ffffff' }}>
                Your Trusted<br />
                <span style={{ color: '#57d99a' }}>Manufacturing</span><br />
                Partner in India
              </h1>
              <p className="text-base md:text-lg mb-8 max-w-lg leading-relaxed"
                style={{ color: 'rgba(255,255,255,0.65)' }}>
                End-to-end third-party manufacturing for skin care, hair care, body care, and herbal products — GMP certified, custom formulations, private label ready.
              </p>
              <div className="flex flex-wrap gap-3">
                <EnquiryButton className="btn-primary px-7 py-3.5">Get a Free Quote</EnquiryButton>
                <Link href="/products" className="btn-outline-white px-7 py-3.5">View Product Range →</Link>
              </div>
              {/* Quick stats */}
              <div className="flex flex-wrap gap-8 mt-10 pt-8"
                style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                {[
                  { num: '500+', label: 'Product Range' },
                  { num: '200+', label: 'Clients' },
                  { num: '15+', label: 'Years Exp.' },
                  { num: '28', label: 'States' },
                ].map(s => (
                  <div key={s.label}>
                    <div className="text-2xl font-black" style={{ color: '#ffffff' }}>{s.num}</div>
                    <div className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.45)' }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative w-72 h-72">
                <div className="w-full h-full rounded-full flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, rgba(26,95,209,0.18) 0%, rgba(31,170,94,0.12) 100%)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <div className="text-center">
                    <div className="text-6xl mb-2">🏭</div>
                    <div className="font-black text-base" style={{ color: '#fff' }}>GMP Certified</div>
                    <div className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.45)' }}>Manufacturing Facility</div>
                  </div>
                  {[
                    { icon: '🧴', style: { top: '-20px', left: '50%', transform: 'translateX(-50%)' } },
                    { icon: '💆', style: { top: '50%', right: '-20px', transform: 'translateY(-50%)' } },
                    { icon: '🌿', style: { bottom: '-20px', left: '50%', transform: 'translateX(-50%)' } },
                    { icon: '🔬', style: { top: '50%', left: '-20px', transform: 'translateY(-50%)' } },
                  ].map((o, i) => (
                    <div key={i} className="absolute w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                      style={{ ...o.style, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}>
                      {o.icon}
                    </div>
                  ))}
                </div>
                <div className="absolute inset-0 rounded-full pointer-events-none"
                  style={{ border: '1px dashed rgba(255,255,255,0.07)', transform: 'scale(1.3)' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ MARQUEE ═════════════════════════════════════════════════════ */}
      <div className="overflow-hidden py-3" style={{ background: '#1a5fd1' }}>
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((item, i) => (
            <span key={i} className="text-xs font-bold uppercase tracking-widest whitespace-nowrap flex items-center gap-3"
              style={{ color: 'rgba(255,255,255,0.9)' }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.5)' }} />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ══ ABOUT ════════════════════════════════════════════════════════ */}
      <section className="sec" style={{ background: '#ffffff', color: 'var(--navy)' }}>
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <div className="sec-label sec-label-green">Who We Are</div>
              <h2 className="sec-title mt-3" style={{ color: 'var(--navy)' }}>
                Jivita Pharma —<br />Manufacturing Excellence
              </h2>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--muted)', fontSize: 15 }}>
                We are a leading third-party manufacturer of personal care and pharmaceutical products in India.
                With our GMP-certified facility, we help brands launch high-quality products under their own label.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Complete end-to-end manufacturing solution',
                  'Custom formulation development by expert R&D team',
                  'MOQ suitable for startups & established brands',
                  'Regulatory support & documentation assistance',
                ].map(pt => (
                  <li key={pt} className="flex items-start gap-3 text-sm" style={{ color: 'var(--muted)' }}>
                    <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold"
                      style={{ background: 'var(--green)', color: '#fff' }}>✓</span>
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link href="/about" className="btn-primary">About Us</Link>
                <Link href="/contact" className="btn-green">Contact Us</Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: '🏭', label: 'GMP Facility',  value: '10,000 sq.ft', bg: '#e8f0fc' },
                { icon: '👨‍🔬', label: 'R&D Team',   value: '25+ Experts',  bg: '#e8f8ef' },
                { icon: '📦', label: 'Products',      value: '500+ SKUs',    bg: '#e4f5f2' },
                { icon: '🌍', label: 'Clients',       value: '200+ Brands',  bg: '#fef3dc' },
              ].map(m => (
                <div key={m.label} className="rounded-2xl p-5 text-center" style={{ background: m.bg, color: 'var(--navy)' }}>
                  <div className="text-4xl mb-2">{m.icon}</div>
                  <div className="font-black text-lg">{m.value}</div>
                  <div className="text-xs font-semibold mt-0.5" style={{ color: 'var(--muted)' }}>{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ SEGMENTS ════════════════════════════════════════════════════ */}
      <section className="sec" style={{ background: 'var(--bg)', color: 'var(--navy)' }}>
        <div className="container">
          <div className="text-center mb-14">
            <div className="sec-label">Manufacturing Range</div>
            <h2 className="sec-title mt-2" style={{ color: 'var(--navy)' }}>Products We Manufacture</h2>
            <p className="sec-sub mx-auto" style={{ color: 'var(--muted)' }}>
              Comprehensive manufacturing across all major personal care and wellness segments.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SEGMENTS.map(seg => (
              <Link key={seg.label} href={seg.href} className="segment-card group block" style={{ color: 'var(--navy)' }}>
                <div className="segment-card-top relative" style={{ background: seg.bg }}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-28 h-28 rounded-full" style={{ border: `2px solid ${seg.accent}`, opacity: 0.2 }} />
                    <div className="absolute w-20 h-20 rounded-full" style={{ border: `2px solid ${seg.accent}`, opacity: 0.3 }} />
                  </div>
                  <span className="relative z-10 text-5xl group-hover:scale-110 transition-transform duration-300">{seg.icon}</span>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-base" style={{ color: 'var(--navy)' }}>{seg.label}</h3>
                    <span className="text-lg group-hover:translate-x-1 transition-transform" style={{ color: seg.accent }}>→</span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{seg.desc}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/products" className="btn-primary">View Full Product Catalogue →</Link>
          </div>
        </div>
      </section>

      {/* ══ WHY US ══════════════════════════════════════════════════════ */}
      <section className="sec" style={{ background: '#ffffff', color: 'var(--navy)' }}>
        <div className="container">
          <div className="text-center mb-14">
            <div className="sec-label sec-label-teal">Why Partner With Us</div>
            <h2 className="sec-title mt-2" style={{ color: 'var(--navy)' }}>The Jivita Advantage</h2>
            <p className="sec-sub mx-auto" style={{ color: 'var(--muted)' }}>
              Manufacturing excellence combined with business flexibility to help your brand succeed.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_US.map(w => (
              <div key={w.title} className="card" style={{ color: 'var(--navy)' }}>
                <div className="card-icon" style={{ background: w.bg }}>
                  <span className="text-2xl">{w.icon}</span>
                </div>
                <h3 className="font-bold text-base mb-2" style={{ color: 'var(--navy)' }}>{w.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PROCESS (dark section) ═══════════════════════════════════════ */}
      <section className="sec" style={{ background: '#0d1f3c', color: '#ffffff' }}>
        <div className="container">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest rounded-full px-4 py-2 mb-4"
              style={{ background: 'rgba(87,217,154,0.1)', color: '#57d99a', border: '1px solid rgba(87,217,154,0.2)' }}>
              Simple Process
            </div>
            <h2 className="sec-title" style={{ color: '#ffffff' }}>How It Works</h2>
            <p className="sec-sub mx-auto" style={{ color: 'rgba(255,255,255,0.55)' }}>
              From your product idea to finished goods in 4 simple steps.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {PROCESS.map((step, i) => (
              <div key={step.num} className="text-center">
                <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-black mx-auto mb-4"
                  style={{ background: i % 2 === 0 ? '#1a5fd1' : '#1faa5e', color: '#fff', boxShadow: '0 4px 16px rgba(0,0,0,0.3)' }}>
                  {step.num}
                </div>
                <h3 className="font-bold text-sm mb-2" style={{ color: '#ffffff' }}>{step.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <EnquiryButton className="btn-green px-8 py-3.5 text-sm">
              Start Your Manufacturing Journey →
            </EnquiryButton>
          </div>
        </div>
      </section>

      {/* ══ CERTIFICATIONS ══════════════════════════════════════════════ */}
      <section className="sec-sm" style={{ background: 'var(--bg)', color: 'var(--navy)' }}>
        <div className="container">
          <div className="text-center mb-10">
            <div className="sec-label sec-label-gold">Compliance & Quality</div>
            <h2 className="sec-title mt-2" style={{ color: 'var(--navy)' }}>Our Certifications</h2>
            <p className="sec-sub mx-auto" style={{ color: 'var(--muted)' }}>
              Every product meets the highest regulatory and quality standards.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CERTS.map(c => (
              <div key={c.label} className="cert-badge flex-col text-center" style={{ color: 'var(--navy)' }}>
                <span className="text-3xl mb-2">{c.icon}</span>
                <span className="font-bold text-xs" style={{ color: 'var(--navy)' }}>{c.label}</span>
                <span className="text-[10px] mt-0.5" style={{ color: 'var(--muted)' }}>{c.sub}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/quality-certifications" className="text-sm font-bold" style={{ color: 'var(--blue)' }}>
              View All Certifications →
            </Link>
          </div>
        </div>
      </section>

      {/* ══ PRODUCTS ════════════════════════════════════════════════════ */}
      {products.length > 0 && (
        <section className="sec" style={{ background: '#ffffff', color: 'var(--navy)' }}>
          <div className="container">
            <div className="flex items-end justify-between mb-12">
              <div>
                <div className="sec-label">Product Catalogue</div>
                <h2 className="sec-title mt-2" style={{ color: 'var(--navy)' }}>Featured Products</h2>
              </div>
              <Link href="/products" className="hidden sm:block text-sm font-bold" style={{ color: 'var(--blue)' }}>
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {products.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}

      {/* ══ TESTIMONIALS ════════════════════════════════════════════════ */}
      <section className="sec" style={{ background: 'var(--bg)', color: 'var(--navy)' }}>
        <div className="container">
          <div className="text-center mb-12">
            <div className="sec-label sec-label-green">Client Feedback</div>
            <h2 className="sec-title mt-2" style={{ color: 'var(--navy)' }}>What Our Partners Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Rahul Sharma',  role: 'Brand Owner, Delhi',         init: 'RS', text: 'Jivita Pharma helped us launch our skin care brand with zero hassle. The formulation quality is outstanding and delivery was on schedule.' },
              { name: 'Priya Agarwal', role: 'Director, Mumbai Cosmetics',  init: 'PA', text: 'The custom formulations they developed for our hair care line exceeded our expectations. Professional team, transparent pricing, excellent quality.' },
              { name: 'Vikram Singh',  role: 'Distributor, Jaipur',         init: 'VS', text: 'Working with Jivita Pharma for 3 years. Consistent quality, fast turnaround, and a team that genuinely cares about your brand success.' },
            ].map(t => (
              <div key={t.name} className="card relative" style={{ color: 'var(--navy)' }}>
                <div className="text-5xl absolute top-4 right-5 font-serif pointer-events-none"
                  style={{ color: 'var(--blue)', opacity: 0.1, fontFamily: 'Georgia' }}>&ldquo;</div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-black flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #1a5fd1, #0e8c79)', color: '#fff' }}>
                    {t.init}
                  </div>
                  <div>
                    <p className="font-bold text-sm" style={{ color: 'var(--navy)' }}>{t.name}</p>
                    <p className="text-xs" style={{ color: 'var(--muted)' }}>{t.role}</p>
                  </div>
                </div>
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="text-amber-400 text-sm">★</span>
                  ))}
                </div>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA (dark section) ══════════════════════════════════════════ */}
      <section className="relative overflow-hidden" style={{ background: '#1a5fd1', color: '#ffffff', padding: '72px 0' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.06 }}>
          <svg width="100%" height="100%">
            <defs><pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="white" />
            </pattern></defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>
        <div className="container relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-4" style={{ color: '#ffffff' }}>
            Ready to Launch Your Product?
          </h2>
          <p className="text-base mb-8 max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.75)' }}>
            Get in touch today. We&apos;ll guide you from formulation to finished product with complete transparency.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <EnquiryButton className="btn-green text-sm px-8 py-3.5">
              Get a Free Quote
            </EnquiryButton>
            <a href="tel:+918851180015" className="btn-outline-white text-sm px-8 py-3.5"
              style={{ color: '#ffffff', borderColor: 'rgba(255,255,255,0.5)' }}>
              📞 +91 88511 80015
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
