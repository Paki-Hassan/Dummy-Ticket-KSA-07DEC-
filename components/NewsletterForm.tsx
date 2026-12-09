'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { useLanguage } from './LanguageProvider';

export function NewsletterForm() {
  const { isArabic } = useLanguage();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      setErrorMsg(
        isArabic
          ? 'يرجى إدخال بريد إلكتروني صحيح.'
          : 'Please enter a valid email address.'
      );
      return;
    }

    setStatus('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setStatus('error');
        setErrorMsg(
          data.error ??
            (isArabic
              ? 'فشل الاشتراك. يرجى المحاولة مرة أخرى.'
              : 'Subscription failed. Please try again.')
        );
        return;
      }
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
      setErrorMsg(
        isArabic
          ? 'خطأ في الشبكة. يرجى المحاولة مرة أخرى.'
          : 'Network error. Please try again.'
      );
    }
  };

  return (
    <div className="bg-[#EAFBF8] rounded-3xl border border-[#CBE7E2] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-[#69DFCE] flex items-center justify-center text-[#1D2766] shrink-0">
          <Mail className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <h3 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic
              ? 'غير جاهز للحجز الآن، وتريد البقاء على تواصل؟'
              : 'Not ready to book, but want to stay in touch?'}
          </h3>
          <p className="text-sm text-[#4A5578]">
            {isArabic
              ? 'اشترك في نشرتنا للحصول على نصائح تأشيرات شنغن والسعودية وإلهام السفر والعروض.'
              : 'Subscribe to our newsletter for Schengen & KSA visa tips, travel inspiration, and discounts.'}
          </p>
        </div>
      </div>

      {status === 'success' ? (
        <div className="inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-white border border-[#B8E3DC] text-sm font-semibold text-[#1D2766]">
          <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
          <span>
            {isArabic
              ? 'تم اشتراكك بنجاح! تفقد بريدك للحصول على نصائح السفر.'
              : "You're subscribed! Watch your inbox for travel tips."}
          </span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="w-full lg:w-auto flex flex-col gap-1.5">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <label htmlFor="newsletter-email" className="sr-only">
              {isArabic ? 'البريد الإلكتروني' : 'Email address'}
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={isArabic ? 'أدخل بريدك الإلكتروني' : 'Enter your email'}
              className="w-full sm:w-72 px-4 py-3 rounded-full bg-white border border-[#B8E3DC] text-sm text-[#1D2766] placeholder:text-[#6B7699] focus:outline-2 focus:outline-[#1D2766]"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="px-6 py-3 rounded-full bg-[#1D2766] hover:bg-[#141C4E] disabled:opacity-60 text-white font-display font-bold text-sm transition-colors whitespace-nowrap shrink-0"
            >
              {status === 'loading'
                ? isArabic
                  ? 'جاري الاشتراك...'
                  : 'Subscribing...'
                : isArabic
                  ? 'اشترك'
                  : 'Subscribe'}
            </button>
          </div>
          {status === 'error' && errorMsg && (
            <p role="alert" className="text-xs font-medium text-[#B91C1C] px-2">
              {errorMsg}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
