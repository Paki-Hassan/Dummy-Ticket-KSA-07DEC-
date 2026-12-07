'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Headphones, Mail, Send } from 'lucide-react';
import { FaqAccordion } from '@/components/FaqAccordion';

export default function SupportPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pnr, setPnr] = useState('');
  const [topic, setTopic] = useState('PNR Verification Help');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [ticketId, setTicketId] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, pnr, topic, message }),
      });
      const data = (await res.json()) as { ticket?: { id: string }; error?: string };
      if (!res.ok || !data.ticket) {
        setError(data.error ?? 'Could not submit inquiry.');
        setSubmitting(false);
        return;
      }
      setTicketId(data.ticket.id);
      setName('');
      setEmail('');
      setPnr('');
      setMessage('');
    } catch {
      setError('Network error submitting request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-gradient-to-b from-[#EAFBF8] via-white to-white py-12 px-4 sm:px-6">
      <div className="max-w-[1100px] mx-auto space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-medium text-[#4A5578]">
                24/7 Human Support · dummyticketksa.com
              </p>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1D2766] tracking-tight text-balance">
                How can our travel desk help?
              </h1>
              <p className="text-base text-[#4A5578] leading-relaxed">
                Real travel specialists respond to most inquiries within 30 minutes—whether you need a surname correction, a second airline PNR, or a full-ticket quote.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-[#CBE7E2] p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#EAFBF8] flex items-center justify-center text-[#1D2766] shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display font-bold text-sm text-[#1D2766]">
                    30-minute average response
                  </p>
                  <p className="text-xs text-[#4A5578] mt-0.5">
                    Covered 24/7 across Riyadh (AST), Europe, and global time zones.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#CBE7E2] p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#EAFBF8] flex items-center justify-center text-[#1D2766] shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display font-bold text-sm text-[#1D2766]">
                    support@dummyticketksa.com
                  </p>
                  <p className="text-xs text-[#4A5578] mt-0.5">
                    Include your 6-character PNR code for fastest service.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#CBE7E2] p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#EAFBF8] flex items-center justify-center text-[#1D2766] shrink-0">
                  <Headphones className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display font-bold text-sm text-[#1D2766]">
                    Flexible Correction Desk
                  </p>
                  <p className="text-xs text-[#4A5578] mt-0.5">
                    Purchased Flexible Reservation? Request 1 free date, route, or name correction anytime within validity.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#CBE7E2] p-6 sm:p-8">
            {ticketId ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#EEFBF0] border border-[#BBE5C0] flex items-center justify-center text-[#0F766E] mx-auto">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                </div>
                <h2 className="font-display font-bold text-2xl text-[#1D2766]">
                  Support Request Received
                </h2>
                <p className="text-sm text-[#4A5578] max-w-md mx-auto">
                  Reference <span className="font-mono font-bold text-[#1D2766]">{ticketId}</span> has been assigned to our travel desk. Expect a reply within 30 minutes.
                </p>
                <button
                  type="button"
                  onClick={() => setTicketId('')}
                  className="px-6 py-3 rounded-full bg-[#EAFBF8] hover:bg-[#D5F7F1] border border-[#B8E3DC] font-display font-bold text-sm text-[#1D2766] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h2 className="font-display font-bold text-xl text-[#1D2766]">
                  Send us a message
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="support-name"
                      className="block text-sm font-display font-bold text-[#1D2766]"
                    >
                      Your Name
                    </label>
                    <input
                      id="support-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-[#B8E3DC] text-sm text-[#1D2766] focus:outline-2 focus:outline-[#1D2766]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="support-email"
                      className="block text-sm font-display font-bold text-[#1D2766]"
                    >
                      Email Address
                    </label>
                    <input
                      id="support-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-[#B8E3DC] text-sm text-[#1D2766] focus:outline-2 focus:outline-[#1D2766]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="support-topic"
                      className="block text-sm font-display font-bold text-[#1D2766]"
                    >
                      Topic
                    </label>
                    <select
                      id="support-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-[#B8E3DC] text-sm text-[#1D2766] focus:outline-2 focus:outline-[#1D2766]"
                    >
                      <option>PNR Verification Help</option>
                      <option>Flexible Reservation Correction</option>
                      <option>Upgrade to Full Ticket</option>
                      <option>Visa Application Question</option>
                      <option>Billing or Receipt</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="support-pnr"
                      className="block text-sm font-display font-bold text-[#1D2766]"
                    >
                      PNR Code <span className="font-normal text-[#4A5578]">(Optional)</span>
                    </label>
                    <input
                      id="support-pnr"
                      type="text"
                      value={pnr}
                      onChange={(e) => setPnr(e.target.value.toUpperCase())}
                      placeholder="e.g. K7M9QX"
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-[#B8E3DC] font-mono text-sm uppercase text-[#1D2766] focus:outline-2 focus:outline-[#1D2766]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="support-message"
                    className="block text-sm font-display font-bold text-[#1D2766]"
                  >
                    How can we help?
                  </label>
                  <textarea
                    id="support-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your question, visa deadline, or requested correction..."
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-[#B8E3DC] text-sm text-[#1D2766] focus:outline-2 focus:outline-[#1D2766]"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="p-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-xs font-medium text-[#B91C1C]"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-sparkling-gold w-full sm:w-auto px-8 py-3.5 rounded-full disabled:opacity-60 font-display font-extrabold text-sm inline-flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{submitting ? 'Sending...' : 'Send Support Request'}</span>
                </button>
              </form>
            )}
          </div>
        </div>

        <section id="faq" className="space-y-6 pt-4 border-t border-[#E2F3F0]">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1D2766] text-center">
            Frequently Asked Questions
          </h2>
          <FaqAccordion />
        </section>
      </div>
    </div>
  );
}
