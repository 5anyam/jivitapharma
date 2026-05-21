import Link from 'next/link';

const WA_NUMBER = process.env.NEXT_PUBLIC_WA_PHONE ?? '91XXXXXXXXXX';
const WA_URL = `https://api.whatsapp.com/send/?phone=${WA_NUMBER}&text=${encodeURIComponent('Hi Jivita Pharma, I would like to enquire about third party manufacturing.')}&type=phone_number&app_absent=0`;

const SERVICES = [
  { label: 'Skin Care Manufacturing', href: '/skin' },
  { label: 'Hair Care Manufacturing', href: '/hair' },
  { label: 'Body Care Manufacturing', href: '/body' },
  { label: 'Herbal Products', href: '/products' },
  { label: 'Private Label Services', href: '/contact' },
  { label: 'Custom Formulations', href: '/contact' },
];

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Our Products', href: '/products' },
  { label: 'Quality Certifications', href: '/quality-certifications' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'Contact Us', href: '/contact' },
];

const CERTS = ['WHO-GMP', 'ISO 9001', 'Ayush Approved', 'FSSAI', 'NABL Lab', 'DCGI'];

export default function Footer() {
  return (
    <footer style={{ background: '#0a1628', color: '#94a3b8' }}>
      {/* Main footer */}
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand col */}
          <div className="lg:col-span-1">
            <Link href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.png" alt="Jivita Pharma" className="h-11 w-auto object-contain bg-white px-3 py-1.5 rounded-lg mb-5" />
            </Link>
            <p className="text-sm leading-relaxed mb-5">
              Leading third-party manufacturer of skin care, hair care, body care and herbal products. GMP certified. PAN India delivery.
            </p>
            {/* Certifications */}
            <div className="flex flex-wrap gap-2 mb-6">
              {CERTS.map(c => (
                <span key={c} className="text-[10px] font-bold px-2.5 py-1 rounded-full border" style={{ color: '#57d99a', borderColor: 'rgba(87,217,154,0.25)', background: 'rgba(87,217,154,0.06)' }}>
                  {c}
                </span>
              ))}
            </div>
            {/* Contact quick */}
            <div className="space-y-2.5 text-sm">
              <a href="tel:+918851180015" className="flex items-center gap-2 hover:text-white transition-colors">
                <span className="text-blue-400">📞</span> +91 88511 80015
              </a>
              <a href="mailto:info@jivitapharma.co.in" className="flex items-center gap-2 hover:text-white transition-colors">
                <span className="text-blue-400">✉️</span> info@jivitapharma.co.in
              </a>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                <span>💬</span> WhatsApp Us
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm flex items-center gap-2 hover:text-white transition-colors group">
                    <span className="text-blue-400 group-hover:translate-x-1 transition-transform">›</span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-5">Our Services</h4>
            <ul className="space-y-2.5">
              {SERVICES.map(s => (
                <li key={s.label}>
                  <Link href={s.href} className="text-sm flex items-center gap-2 hover:text-white transition-colors group">
                    <span className="text-green-400 group-hover:translate-x-1 transition-transform">›</span>
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in Touch */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-5">Get in Touch</h4>
            <p className="text-sm mb-5 leading-relaxed">
              Ready to start your third-party manufacturing journey? Talk to our experts today.
            </p>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 justify-center w-full py-3 rounded-lg font-bold text-sm text-white mb-3 transition-all hover:opacity-90"
              style={{ background: '#25D366' }}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Enquiry
            </a>
            <Link href="/contact"
              className="flex items-center gap-2 justify-center w-full py-3 rounded-lg font-bold text-sm text-white transition-all hover:opacity-90"
              style={{ background: '#1a5fd1' }}>
              Send Enquiry Form
            </Link>
            <div className="mt-5 pt-5 flex items-center gap-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              {[
                { href: 'https://www.linkedin.com/in/jivita-pharma-682335308', icon: 'fab fa-linkedin' },
                { href: 'https://www.instagram.com/jivitapharma/', icon: 'fab fa-instagram' },
                { href: 'https://x.com/JivitaPharma', icon: 'fab fa-twitter' },
                { href: 'https://www.facebook.com/people/Jivita-Pharma/61559904422614/', icon: 'fab fa-facebook-f' },
                { href: 'https://www.youtube.com/@jivitapharma', icon: 'fab fa-youtube' },
              ].map(s => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs text-gray-400 hover:text-white transition-colors"
                  style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <i className={s.icon} />
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-[1200px] mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs" style={{ color: '#475569' }}>
          <p>© {new Date().getFullYear()} Jivita Pharma. All Rights Reserved.</p>
          <p>
            Developed by{' '}
            <a href="https://proshala.com" target="_blank" rel="noopener noreferrer"
              className="font-bold hover:text-blue-400 transition-colors" style={{ color: '#1a5fd1' }}>
              Proshala Tech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
