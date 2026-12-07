export interface Airport {
  iata: string;
  name: string;
  city: string;
  country: string;
  region: 'KSA' | 'GCC' | 'Europe' | 'Asia' | 'Americas' | 'Africa';
}

export const AIRPORTS: Airport[] = [
  // Saudi Arabia (Primary KSA hubs)
  { iata: 'RUH', name: 'King Khalid International Airport', city: 'Riyadh', country: 'Saudi Arabia', region: 'KSA' },
  { iata: 'JED', name: 'King Abdulaziz International Airport', city: 'Jeddah', country: 'Saudi Arabia', region: 'KSA' },
  { iata: 'DMM', name: 'King Fahd International Airport', city: 'Dammam', country: 'Saudi Arabia', region: 'KSA' },
  { iata: 'MED', name: 'Prince Mohammad Bin Abdulaziz Airport', city: 'Madinah', country: 'Saudi Arabia', region: 'KSA' },
  { iata: 'AHB', name: 'Abha International Airport', city: 'Abha', country: 'Saudi Arabia', region: 'KSA' },
  { iata: 'TIF', name: 'Taif Regional Airport', city: 'Taif', country: 'Saudi Arabia', region: 'KSA' },

  // GCC & Middle East
  { iata: 'DXB', name: 'Dubai International Airport', city: 'Dubai', country: 'UAE', region: 'GCC' },
  { iata: 'AUH', name: 'Zayed International Airport', city: 'Abu Dhabi', country: 'UAE', region: 'GCC' },
  { iata: 'DOH', name: 'Hamad International Airport', city: 'Doha', country: 'Qatar', region: 'GCC' },
  { iata: 'BAH', name: 'Bahrain International Airport', city: 'Manama', country: 'Bahrain', region: 'GCC' },
  { iata: 'KWI', name: 'Kuwait International Airport', city: 'Kuwait City', country: 'Kuwait', region: 'GCC' },
  { iata: 'MCT', name: 'Muscat International Airport', city: 'Muscat', country: 'Oman', region: 'GCC' },
  { iata: 'AMM', name: 'Queen Alia International Airport', city: 'Amman', country: 'Jordan', region: 'GCC' },

  // Europe & Schengen
  { iata: 'LHR', name: 'London Heathrow Airport', city: 'London', country: 'United Kingdom', region: 'Europe' },
  { iata: 'CDG', name: 'Charles de Gaulle Airport', city: 'Paris', country: 'France', region: 'Europe' },
  { iata: 'AMS', name: 'Amsterdam Airport Schiphol', city: 'Amsterdam', country: 'Netherlands', region: 'Europe' },
  { iata: 'FRA', name: 'Frankfurt Airport', city: 'Frankfurt', country: 'Germany', region: 'Europe' },
  { iata: 'MAD', name: 'Adolfo Suárez Madrid-Barajas', city: 'Madrid', country: 'Spain', region: 'Europe' },
  { iata: 'BCN', name: 'Barcelona-El Prat Airport', city: 'Barcelona', country: 'Spain', region: 'Europe' },
  { iata: 'FCO', name: 'Leonardo da Vinci-Fiumicino', city: 'Rome', country: 'Italy', region: 'Europe' },
  { iata: 'IST', name: 'Istanbul Airport', city: 'Istanbul', country: 'Turkey', region: 'Europe' },
  { iata: 'ZRH', name: 'Zurich Airport', city: 'Zurich', country: 'Switzerland', region: 'Europe' },
  { iata: 'VIE', name: 'Vienna International Airport', city: 'Vienna', country: 'Austria', region: 'Europe' },

  // Asia
  { iata: 'BKK', name: 'Suvarnabhumi Airport', city: 'Bangkok', country: 'Thailand', region: 'Asia' },
  { iata: 'SIN', name: 'Singapore Changi Airport', city: 'Singapore', country: 'Singapore', region: 'Asia' },
  { iata: 'KUL', name: 'Kuala Lumpur International Airport', city: 'Kuala Lumpur', country: 'Malaysia', region: 'Asia' },
  { iata: 'MNL', name: 'Ninoy Aquino International Airport', city: 'Manila', country: 'Philippines', region: 'Asia' },
  { iata: 'DEL', name: 'Indira Gandhi International Airport', city: 'New Delhi', country: 'India', region: 'Asia' },
  { iata: 'BOM', name: 'Chhatrapati Shivaji Maharaj', city: 'Mumbai', country: 'India', region: 'Asia' },
  { iata: 'CGK', name: 'Soekarno-Hatta International', city: 'Jakarta', country: 'Indonesia', region: 'Asia' },
  { iata: 'ISB', name: 'Islamabad International Airport', city: 'Islamabad', country: 'Pakistan', region: 'Asia' },
  { iata: 'NRT', name: 'Narita International Airport', city: 'Tokyo', country: 'Japan', region: 'Asia' },

  // Africa & Americas
  { iata: 'CAI', name: 'Cairo International Airport', city: 'Cairo', country: 'Egypt', region: 'Africa' },
  { iata: 'CMN', name: 'Mohammed V International Airport', city: 'Casablanca', country: 'Morocco', region: 'Africa' },
  { iata: 'JFK', name: 'John F. Kennedy International', city: 'New York', country: 'United States', region: 'Americas' },
  { iata: 'LAX', name: 'Los Angeles International Airport', city: 'Los Angeles', country: 'United States', region: 'Americas' },
  { iata: 'YYZ', name: 'Toronto Pearson International', city: 'Toronto', country: 'Canada', region: 'Americas' },
];

export function findAirport(iata: string): Airport | undefined {
  return AIRPORTS.find((a) => a.iata.toUpperCase() === iata.toUpperCase());
}

export function searchAirports(query: string): Airport[] {
  const q = query.trim().toLowerCase();
  if (!q) return AIRPORTS;
  return AIRPORTS.filter(
    (a) =>
      a.iata.toLowerCase().includes(q) ||
      a.city.toLowerCase().includes(q) ||
      a.country.toLowerCase().includes(q) ||
      a.name.toLowerCase().includes(q)
  );
}
