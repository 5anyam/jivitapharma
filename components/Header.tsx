'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import EnquiryModal from './EnquiryModal';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/products', label: 'Products' },
  { href: '/quality-certifications', label: 'Certifications' },
  { href: '/blogs', label: 'Blogs' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className="sticky top-0 z-50 bg-white transition-shadow duration-300"
        style={{ boxShadow: scrolled ? '0 2px 24px rgba(13,31,60,0.10)' : '0 1px 0 #e4eaf3' }}
      >
        {/* ── TOP RIBBON ──────────────────────────────────────────── */}
        <div className="hidden md:block text-xs" style={{ background: '#0d1f3c', color: 'rgba(255,255,255,0.65)' }}>
          <div className="container flex items-center justify-between py-2">
            <div className="flex items-center gap-6">
              <a href="mailto:info@jivitapharma.co.in" className="flex items-center gap-1.5 hover:text-white transition-colors">
                <svg className="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                info@jivitapharma.co.in
              </a>
              <a href="tel:+918851180015" className="flex items-center gap-1.5 hover:text-white transition-colors">
                <svg className="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +91 88511 80015
              </a>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="opacity-50">Follow us:</span>
              {[
                { href: 'https://www.linkedin.com/in/jivita-pharma-682335308', icon: 'fab fa-linkedin' },
                { href: 'https://www.instagram.com/jivitapharma/', icon: 'fab fa-instagram' },
                { href: 'https://x.com/JivitaPharma', icon: 'fab fa-twitter' },
              ].map(s => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="w-6 h-6 flex items-center justify-center rounded hover:text-white transition-colors text-xs">
                  <i className={s.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ── MAIN NAV ────────────────────────────────────────────── */}
        <div className="container">
          <div className="flex items-center justify-between h-16 md:h-[68px]">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 flex-shrink-0">
              <img src="/logo.png" alt="Jivita Pharma" className="h-10 md:h-11 w-auto object-contain" />
              <div className="hidden sm:block leading-tight">
                <p className="text-[11px] font-semibold" style={{ color: '#64748b' }}>Third Party Manufacturing</p>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV.map(link => {
                const active = link.href === '/' ? pathname === '/' : pathname?.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-3.5 py-2 text-[13.5px] font-600 rounded-lg transition-all whitespace-nowrap relative"
                    style={{
                      fontWeight: active ? 700 : 600,
                      color: active ? '#1a5fd1' : '#1a202c',
                      background: active ? '#e8f0fc' : 'transparent',
                    }}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setEnquiryOpen(true)}
                className="hidden sm:flex btn-primary text-sm px-5 py-2.5"
              >
                Get Quote
              </button>

              {/* Hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-lg transition-colors hover:bg-gray-50"
                aria-label="Menu"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--navy)' }}>
                  {mobileOpen
                    ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  }
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t bg-white" style={{ borderColor: '#e4eaf3' }}>
            <div className="container py-4 space-y-1">
              {NAV.map(link => {
                const active = link.href === '/' ? pathname === '/' : pathname?.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors"
                    style={{
                      color: active ? '#1a5fd1' : '#1a202c',
                      background: active ? '#e8f0fc' : 'transparent',
                    }}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-3 pb-1">
                <button
                  onClick={() => { setMobileOpen(false); setEnquiryOpen(true); }}
                  className="w-full btn-primary justify-center"
                >
                  Get a Quote
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      <EnquiryModal isOpen={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </>
  );
}
