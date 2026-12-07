'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileText,
  Headphones,
  Laptop,
  Plane,
  PlaneTakeoff,
  ShieldCheck,
  Sparkles,
  Ticket,
  Timer,
  Wallet,
} from 'lucide-react';
import { EMBASSY_QUOTES, PARTNER_AIRLINES } from '@/lib/content';
import { TestimonialsCarousel } from './TestimonialsCarousel';
import { FaqAccordion } from './FaqAccordion';
import { NewsletterForm } from './NewsletterForm';
import { SampleTicketModal } from './SampleTicketModal';
import { HeroBoardingPass } from './HeroBoardingPass';

const HERO_PRESETS = [
  { from: 'JED', fromCity: 'Jeddah', to: 'CDG', toCity: 'Paris', airline: 'Saudia • SV 123' },
  { from: 'RUH', fromCity: 'Riyadh', to: 'LHR', toCity: 'London', airline: 'Saudia • SV 119' },
  { from: 'DMM', fromCity: 'Dammam', to: 'DXB', toCity: 'Dubai', airline: 'Emirates • EK 824' },
  { from: 'AUH', fromCity: 'Abu Dhabi', to: 'LHR', toCity: 'London', airline: 'Etihad • EY 19' },
];

export function LandingPage() {
  const [sampleOpen, setSampleOpen] = useState(false);
  const [presetIdx, setPresetIdx] = useState(0);
  const activePreset = HERO_PRESETS[presetIdx];

  return (
    <div className="bg-white">
      {/* Top Mint Canvas + Hero Split Card */}
      <section className="bg-gradient-to-b from-[#B4F1E7] via-[#D8F8F3] to-[#FFFFFF] pt-8 pb-12 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto space-y-6">
          <div className="bg-[#EAFBF8] rounded-[2rem] border border-[#9FE4D9] p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy & Primary CTA */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-4">
                <h1 className="font-display font-extrabold text-[#1D2766] text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] tracking-tight text-balance">
                  Get a verifiable flight reservation in 2 minutes
                </h1>
                <p className="text-base sm:text-lg text-[#3D496B] leading-relaxed max-w-lg">
                  A dummy ticket is a real flight reservation with a live PNR, not a purchased ticket. Use it for visa applications, airline check-in, proof of onward travel, and immigration checks. Verify it on the global GDS that embassies use. From SAR 20, delivered by email in minutes.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href={`/order?from=${activePreset.from}&to=${activePreset.to}`}
                  className="btn-sparkling-gold inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-display font-extrabold text-sm sm:text-base tracking-tight whitespace-nowrap"
                >
                  <span>Book Now</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <button
                  type="button"
                  onClick={() => setSampleOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white hover:bg-[#F7FEFC] text-[#1D2766] font-display font-bold text-sm border border-[#B8E3DC] transition-colors duration-150 whitespace-nowrap"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>See sample ticket</span>
                </button>
              </div>

              <p className="text-xs sm:text-sm text-[#4A5578] font-medium tabular-nums">
                Booking from <strong className="text-[#1D2766]">Just 30 SAR (8 USD)</strong> - Live Airline PNR included
              </p>
            </div>

            {/* Right Boarding Pass Ticket Stub Preview */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-end gap-4">
              <HeroBoardingPass
                from={activePreset.from}
                fromCity={activePreset.fromCity}
                to={activePreset.to}
                toCity={activePreset.toCity}
                airline={activePreset.airline}
              />

              {/* Interactive route selector for boarding pass preview */}
              <div
                role="group"
                aria-label="Preview sample routes"
                className="w-full max-w-[490px] grid grid-cols-4 gap-1.5"
              >
                {HERO_PRESETS.map((preset, idx) => {
                  const selected = idx === presetIdx;
                  return (
                    <button
                      key={`${preset.from}-${preset.to}`}
                      type="button"
                      onClick={() => setPresetIdx(idx)}
                      className={`px-1.5 sm:px-2.5 py-1.5 rounded-lg font-mono text-[10px] sm:text-[11px] font-semibold transition-colors whitespace-nowrap text-center ${
                        selected
                          ? 'bg-[#1D2766] text-white'
                          : 'bg-white/90 hover:bg-white text-[#1D2766] border border-[#B8E3DC]'
                      }`}
                    >
                      {preset.from} → {preset.to}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 3-Column Trust Strip */}
          <div className="bg-[#EAFBF8] rounded-3xl border border-[#CBE7E2] px-6 py-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="space-y-1">
              <p className="font-display font-extrabold text-lg text-[#1D2766]">
                100% verifiable
              </p>
              <p className="text-sm text-[#4A5578]">flight reservations</p>
            </div>
            <div className="space-y-1 sm:border-x sm:border-[#CBE7E2]">
              <p className="font-display font-extrabold text-lg text-[#1D2766]">
                2 min delivery
              </p>
              <p className="text-sm text-[#4A5578]">by email &amp; instant download</p>
            </div>
            <div className="space-y-1">
              <p className="font-display font-extrabold text-lg text-[#1D2766]">
                24/7 support
              </p>
              <p className="text-sm text-[#4A5578]">from humans</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Fast, Easy & Verifiable Features */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#1D2766] tracking-tight text-balance">
              Flight reservations that are fast, easy &amp; verifiable
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Timer,
                bg: 'bg-[#B4F1E7]',
                title: 'Reservations within 2 minutes',
                desc: 'Arrives via email in 2 minutes. No delay or stress when your flight or embassy visit is around the corner.',
              },
              {
                icon: Ticket,
                bg: 'bg-[#FCE38A]',
                title: 'Simple booking process',
                desc: 'Enter your route details, choose one-way or round-trip, and generate your flight reservation in just a few taps.',
              },
              {
                icon: ShieldCheck,
                bg: 'bg-[#D8F793]',
                title: 'Real reservations, guaranteed',
                desc: 'Verify your reservation directly on the airline’s website. If there is an issue, our desk fixes it ASAP.',
              },
              {
                icon: Headphones,
                bg: 'bg-[#EAFBF8]',
                title: '24/7 human support',
                desc: 'Get fast support via email or contact desk from real travel specialists within 30 minutes, on average.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-3xl border border-[#CBE7E2] p-6 space-y-4"
              >
                <div
                  className={`w-12 h-12 rounded-2xl ${item.bg} border border-[#CBE7E2] flex items-center justify-center text-[#1D2766]`}
                >
                  <item.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#1D2766] leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4A5578]">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/order"
              className="btn-sparkling-gold inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-display font-extrabold text-sm tracking-tight"
            >
              Book Now
            </Link>
          </div>
        </div>
      </section>

      {/* Section: Trusted Reviews */}
      <section className="py-16 px-4 sm:px-6 bg-[#F6FCFB] border-y border-[#E2F3F0]">
        <div className="max-w-[1200px] mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#1D2766] tracking-tight text-balance">
              Trusted by thousands of travelers since 2019
            </h2>
            <p className="text-base text-[#4A5578]">
              Dummy Ticket KSA helps travelers across Saudi Arabia and worldwide enjoy their adventures with less stress &amp; more freedom.
            </p>
          </div>

          <TestimonialsCarousel />
        </div>
      </section>

      {/* Section: Perfect For */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#1D2766] tracking-tight text-balance">
              Dummy Ticket KSA is perfect for...
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Laptop,
                title: 'Digital nomads',
                desc: 'Who are staying in different countries for extended periods of time without fixed return dates.',
              },
              {
                icon: Plane,
                title: 'Frequent travelers',
                desc: 'Who aren’t sure of their onward travel plans yet and want more flexible schedules.',
              },
              {
                icon: FileText,
                title: 'Visa applicants',
                desc: 'Applying at VFS Global, Tasheer, or embassies who need verifiable itineraries without risking full airfare.',
              },
              {
                icon: Clock,
                title: 'Last minute trips',
                desc: 'When you are at the airport check-in desk and need proof of onward travel without delay or hassle.',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-[#F6FCFB] rounded-3xl border border-[#CBE7E2] p-6 space-y-3"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#69DFCE] flex items-center justify-center text-[#1D2766]">
                  <card.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#1D2766]">{card.title}</h3>
                <p className="text-sm leading-relaxed text-[#4A5578]">{card.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/order"
              className="btn-sparkling-gold inline-flex items-center justify-center px-8 py-4 rounded-full font-display font-extrabold text-sm tracking-tight"
            >
              Book Now
            </Link>
          </div>
        </div>
      </section>

      {/* Section: Works with 100+ Airlines (Deep Navy Contrast Band) */}
      <section className="py-16 px-4 sm:px-6 bg-[#1D2766] text-white border-y border-[#2E3C73]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white tracking-tight text-balance">
              Works with 100+ major airlines
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Every reservation is issued on international full-service carriers with a real GDS PNR code that you can verify before traveling or submitting your visa file.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/order"
                className="btn-sparkling-gold inline-flex items-center justify-center px-7 py-3.5 rounded-full font-display font-extrabold text-sm"
              >
                Book Now
              </Link>
              <button
                type="button"
                onClick={() => setSampleOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#EAFBF8] text-[#1D2766] font-display font-bold text-sm transition-colors"
              >
                See sample ticket
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {PARTNER_AIRLINES.map((airline) => (
              <div
                key={airline.code}
                className="bg-[#273276] rounded-2xl border border-[#39468E] p-5 flex flex-col justify-between gap-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="relative w-11 h-11 rounded-xl overflow-hidden border border-white/15 bg-white/5 shrink-0">
                    <Image
                      src={airline.logo}
                      alt={`${airline.name} logo`}
                      fill
                      sizes="44px"
                      referrerPolicy="no-referrer"
                      className={`object-cover ${airline.zoomClass}`}
                    />
                  </span>
                  <span className="font-mono text-xs font-bold text-[#B4F1E7] px-2 py-0.5 rounded-md bg-[#1D2766]/70 border border-[#39468E]">
                    {airline.code}
                  </span>
                </div>
                <div className="space-y-0.5">
                  <p className="font-display font-bold text-base text-white">
                    {airline.name}
                  </p>
                  <p className="text-xs text-white/70">Hub: {airline.hub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Simple 3-Step Booking Process */}
      <section id="how-it-works" className="py-16 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#1D2766] tracking-tight text-balance">
              Simple booking process
            </h2>
            <p className="text-base text-[#4A5578]">
              From search to verifiable itinerary in three straightforward steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                title: 'Enter your route',
                desc: 'Specify your departure & arrival airports, dates, one-way or return, and passenger details exactly as on your passport.',
              },
              {
                num: '02',
                title: 'Make the reservation',
                desc: 'A genuine reservation with a live PNR code is booked by a registered travel agency. Pay securely in USD or SAR.',
              },
              {
                num: '03',
                title: 'Download your reservation',
                desc: 'Download your flight itinerary right away or from your email confirmation, and verify it on the airline website or our PNR portal.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="bg-[#EAFBF8] rounded-3xl border border-[#CBE7E2] p-7 flex flex-col justify-between gap-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display font-bold text-xl text-[#1D2766]">
                    {step.title}
                  </h3>
                  <span className="font-mono font-bold text-2xl text-[#0F766E] tabular-nums">
                    {step.num}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#3D496B]">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/order"
              className="btn-sparkling-gold inline-flex items-center justify-center px-8 py-4 rounded-full font-display font-extrabold text-sm"
            >
              Book Now
            </Link>
            <button
              type="button"
              onClick={() => setSampleOpen(true)}
              className="inline-flex items-center gap-1.5 text-sm font-display font-bold text-[#1D2766] hover:underline px-4 py-2"
            >
              <span>See a sample ticket</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Section: Ultimate Travel Service */}
      <section className="py-16 px-4 sm:px-6 bg-[#EAFBF8] border-y border-[#CBE7E2]">
        <div className="max-w-[1200px] mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#1D2766] tracking-tight text-balance">
              The ultimate travel service for more freedom &amp; peace of mind
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Less stress while traveling',
                desc: 'Reach your destination smoothly without worrying about onward ticket check-in requirements.',
              },
              {
                title: 'Better chance of visa approval',
                desc: 'Submit a real flight reservation that embassy officers can verify directly on the airline portal.',
              },
              {
                title: 'Spend less on tickets, more on adventure',
                desc: 'Meet visa & immigration rules for 30 SAR (8 USD) instead of risking hundreds on non-refundable airfare.',
              },
              {
                title: 'More flexible travel plans',
                desc: 'Decide when and how you travel on your own schedule with zero airline change penalties.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-3xl border border-[#CBE7E2] p-6 space-y-2.5"
              >
                <CheckCircle2 className="w-5 h-5 text-[#0F766E]" aria-hidden="true" />
                <h3 className="font-display font-bold text-lg text-[#1D2766]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#4A5578]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Embassy Guidelines */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#1D2766] tracking-tight text-balance">
              More flexibility while securing your visa
            </h2>
            <p className="text-base text-[#4A5578]">
              Most embassies encourage travelers to wait for visa approval before purchasing a full-priced plane ticket.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EMBASSY_QUOTES.map((item) => (
              <figure
                key={item.country}
                className="bg-[#F6FCFB] rounded-3xl border border-[#CBE7E2] p-7 flex flex-col justify-between gap-6"
              >
                <blockquote className="text-sm sm:text-base leading-relaxed text-[#1D2766] font-medium">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="flex items-center gap-3 pt-4 border-t border-[#DCEEEB]">
                  <span className="text-xl" aria-hidden="true">
                    {item.flag}
                  </span>
                  <div>
                    <p className="font-display font-bold text-sm text-[#1D2766]">
                      {item.country}
                    </p>
                    <p className="text-xs text-[#4A5578]">{item.sourceLabel}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Section: 4 More Reasons */}
      <section className="py-16 px-4 sm:px-6 bg-[#F6FCFB] border-y border-[#E2F3F0]">
        <div className="max-w-[1200px] mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#1D2766] tracking-tight text-balance">
              More reasons you’ll love traveling with Dummy Ticket KSA
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                kicker: 'Peace of mind',
                title: 'Guaranteed for 48 hours (or 14 days)',
                desc: 'Every standard reservation stays live for at least 48 hours—or choose 14-day extended validity for slower embassy reviews.',
                icon: ShieldCheck,
              },
              {
                kicker: 'No stress',
                title: 'Automatically canceled',
                desc: 'Once your reservation window ends, the temporary seat hold cancels automatically. Zero cancellation forms or airline fees.',
                icon: Sparkles,
              },
              {
                kicker: 'Travel on your terms',
                title: 'Activate now or later',
                desc: 'Whether you fly today or have a visa appointment next month, schedule your ticket issuance for the exact date you need.',
                icon: CalendarClock,
              },
              {
                kicker: 'Save money',
                title: 'Cheaper than a full-priced ticket',
                desc: 'Instead of paying hundreds for refundable or throwaway fares, meet your travel requirements starting at just 30 SAR (8 USD).',
                icon: Wallet,
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-3xl border border-[#CBE7E2] p-7 flex items-start gap-5"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#EAFBF8] border border-[#CBE7E2] flex items-center justify-center text-[#1D2766] shrink-0">
                  <card.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#0F766E]">{card.kicker}</p>
                  <h3 className="font-display font-bold text-xl text-[#1D2766]">
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4A5578]">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/order"
              className="btn-sparkling-gold inline-flex items-center justify-center px-8 py-4 rounded-full font-display font-extrabold text-sm"
            >
              Book Now
            </Link>
          </div>
        </div>
      </section>

      {/* Section: Need Help / Categorized FAQ */}
      <section id="faq" className="py-16 px-4 sm:px-6">
        <div className="max-w-[960px] mx-auto space-y-10">
          <div className="text-center space-y-2">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#1D2766] tracking-tight">
              Need help?
            </h2>
            <p className="text-sm font-semibold text-[#0F766E]">
              Get support within 30 min, on average
            </p>
            <p className="text-base text-[#4A5578]">
              Check out our frequently asked questions below or reach out to our team for fast, friendly support.
            </p>
          </div>

          <FaqAccordion />

          <div className="text-center pt-2">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#EAFBF8] hover:bg-[#D5F7F1] border border-[#B8E3DC] font-display font-bold text-sm text-[#1D2766] transition-colors"
            >
              <span>See all FAQs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section: Bottom Conversion Banner & Newsletter */}
      <section className="pb-16 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto space-y-8">
          <div className="bg-[#B4F1E7] rounded-[2rem] border border-[#8CE2D5] px-6 py-12 sm:p-14 text-center space-y-5 text-[#1D2766]">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#1D2766] tracking-tight max-w-2xl mx-auto text-balance">
              Traveling is hard enough. Make it easier with Dummy Ticket KSA!
            </h2>
            <p className="text-base text-[#3D496B] max-w-xl mx-auto">
              Get the peace of mind you need by booking your verifiable flight reservation in 2 minutes or less.
            </p>
            <div className="flex flex-col items-center gap-2.5 pt-2">
              <Link
                href="/order"
                className="btn-sparkling-gold inline-flex items-center justify-center px-9 py-4 rounded-full font-display font-extrabold text-base"
              >
                Book Now
              </Link>
              <span className="text-xs font-medium text-[#3D496B] tabular-nums">
                Booking from Just 30 SAR (8 USD) - Live Airline PNR included
              </span>
            </div>
          </div>

          <NewsletterForm />
        </div>
      </section>

      <SampleTicketModal open={sampleOpen} onClose={() => setSampleOpen(false)} />
    </div>
  );
}
