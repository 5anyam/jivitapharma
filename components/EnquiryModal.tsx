'use client';

import { useState, useEffect, useRef } from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  productId?: number;
  productName?: string;
}

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function EnquiryModal({ isOpen, onClose, productId, productName }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setStatus('idle');
      setErrorMsg('');
      setName('');
      setPhone('');
      document.body.style.overflow = 'hidden';
      setTimeout(() => nameRef.current?.focus(), 120);
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, productId, productName }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Failed to submit');
      setStatus('success');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setStatus('error');
    }
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/65 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-[fadeSlideUp_0.22s_ease-out]">

        {/* Gradient header */}
        <div className="relative px-7 pt-7 pb-6 overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #209be9 100%)' }}>
          {/* Decorative circles */}
          <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full opacity-10 bg-white" />
          <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full opacity-10 bg-[#81c408]" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/15 rounded-full transition-all"
            aria-label="Close"
          >
            <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: 18, height: 18 }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">💬</span>
              <span className="text-xs font-bold text-white/60 uppercase tracking-[0.2em]">Product Enquiry</span>
            </div>
            <h2 className="text-lg font-extrabold text-white leading-snug pr-8 line-clamp-2">
              {productName ?? 'Send Us an Enquiry'}
            </h2>
            <p className="text-white/60 text-xs mt-1.5">We&apos;ll call you back within 24 hours</p>
          </div>
        </div>

        {/* Body */}
        <div className="px-7 py-6">
          {status === 'success' ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ background: 'linear-gradient(135deg, #81c408, #6fa307)' }}>
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-extrabold text-[#292929] mb-2">Enquiry Received! 🎉</h3>
              <p className="text-sm text-gray-500 mb-1 leading-relaxed">
                Thank you, <span className="font-bold text-[#292929]">{name}</span>!
              </p>
              <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                We&apos;ll contact you on{' '}
                <span className="font-bold text-[#209be9]">{phone}</span> within 24 hours.
              </p>
              <button
                onClick={onClose}
                className="btn-green px-10 py-3"
              >
                Done ✓
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name field */}
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Your Name <span className="text-red-400">*</span>
                </label>
                <input
                  ref={nameRef}
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                  className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-100 hover:border-gray-200 focus:border-[#209be9] focus:ring-4 focus:ring-blue-50 outline-none text-[#292929] text-sm transition-all placeholder:text-gray-300 bg-gray-50 focus:bg-white"
                />
              </div>

              {/* Phone field */}
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Phone Number <span className="text-red-400">*</span>
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  required
                  className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-100 hover:border-gray-200 focus:border-[#209be9] focus:ring-4 focus:ring-blue-50 outline-none text-[#292929] text-sm transition-all placeholder:text-gray-300 bg-gray-50 focus:bg-white"
                />
              </div>

              {/* Error message */}
              {status === 'error' && (
                <div className="flex items-start gap-2.5 p-3.5 bg-red-50 border border-red-100 rounded-xl">
                  <span className="text-red-400 text-lg leading-none flex-shrink-0">⚠️</span>
                  <p className="text-xs text-red-600 font-medium leading-relaxed">{errorMsg}</p>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'loading' || !name.trim() || !phone.trim()}
                className="w-full py-4 rounded-xl font-bold text-sm text-white transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ background: 'linear-gradient(135deg, #209be9, #1476b8)', boxShadow: '0 8px 24px rgba(32,155,233,0.3)' }}
              >
                {status === 'loading' ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Submitting...
                  </>
                ) : (
                  <>Send Enquiry →</>
                )}
              </button>

              {/* Trust note */}
              <div className="flex items-center justify-center gap-4 pt-1">
                <span className="text-xs text-gray-400 flex items-center gap-1">🔒 100% Private</span>
                <span className="text-gray-200">|</span>
                <span className="text-xs text-gray-400 flex items-center gap-1">📞 24h Callback</span>
                <span className="text-gray-200">|</span>
                <span className="text-xs text-gray-400 flex items-center gap-1">🇮🇳 India Only</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
