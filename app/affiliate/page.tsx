import Link from 'next/link';
import { Award, DollarSign, Users } from 'lucide-react';

export default function AffiliatePage() {
  return (
    <div className="bg-gradient-to-b from-[#EAFBF8] via-white to-white py-12 px-4 sm:px-6">
      <div className="max-w-[920px] mx-auto space-y-10">
        <div className="space-y-3">
          <p className="text-xs font-medium text-[#4A5578]">Partner Program · dummyticketksa.com</p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1D2766] tracking-tight">
            Earn with the Dummy Ticket KSA Affiliate Program
          </h1>
          <p className="text-base text-[#4A5578] leading-relaxed">
            Do you run a travel agency, visa consultancy in Saudi Arabia, expat community, or travel blog? Refer travelers to dummyticketksa.com and earn commission on every completed flight reservation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: DollarSign,
              title: '25% Revenue Share',
              desc: 'Earn on every standard and extended-validity reservation referred through your partner link.',
            },
            {
              icon: Users,
              title: 'Built for Visa Agencies',
              desc: 'Ideal for Schengen, UK, and GCC travel consultants helping clients prepare complete VFS & Tasheer files.',
            },
            {
              icon: Award,
              title: '30-Day Attribution',
              desc: 'Monthly payouts in USD or SAR bank transfer once your partner balance reaches $50.',
            },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-3xl border border-[#CBE7E2] p-6 space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#D8F793] flex items-center justify-center text-[#1D2766]">
                <item.icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-display font-bold text-lg text-[#1D2766]">{item.title}</h2>
              <p className="text-sm text-[#4A5578] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-[#EAFBF8] rounded-3xl border border-[#CBE7E2] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-xl text-[#1D2766]">
              Ready to become a partner?
            </h2>
            <p className="text-sm text-[#4A5578]">
              Message our desk with your website or agency name to receive your partner code.
            </p>
          </div>
          <Link
            href="/support"
            className="btn-sparkling-gold inline-flex items-center justify-center px-7 py-3.5 rounded-full font-display font-extrabold text-sm whitespace-nowrap"
          >
            Apply via Support Desk
          </Link>
        </div>
      </div>
    </div>
  );
}
