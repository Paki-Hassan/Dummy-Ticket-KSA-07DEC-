import { BookingOrderFlow } from '@/components/BookingOrderFlow';

interface OrderPageProps {
  searchParams: Promise<{
    from?: string;
    to?: string;
    trip?: string;
    extended?: string;
  }>;
}

export default async function OrderPage({ searchParams }: OrderPageProps) {
  const params = await searchParams;
  const hasExplicitOrigin = Boolean(params.from?.trim());
  const initialOrigin = params.from?.trim().toUpperCase() || 'JED';
  const initialDestination = params.to?.trim().toUpperCase() || 'LHR';
  const initialTripType = params.trip === 'round-trip' ? 'round-trip' : 'one-way';
  const initialExtended = params.extended === '1';

  return (
    <div className="bg-gradient-to-b from-[#EAFBF8] via-white to-white py-10 sm:py-14 px-4 sm:px-6">
      <div className="max-w-[1200px] mx-auto space-y-8">
        <div className="max-w-2xl">
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1D2766] tracking-tight text-balance">
            Book your verifiable flight reservation
          </h1>
        </div>

        <BookingOrderFlow
          initialOrigin={initialOrigin}
          initialDestination={initialDestination}
          initialTripType={initialTripType}
          initialExtended={initialExtended}
          autoDetectOrigin={!hasExplicitOrigin}
        />
      </div>
    </div>
  );
}
