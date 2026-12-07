'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, MapPin } from 'lucide-react';
import { findAirport, searchAirports, type Airport } from '@/lib/airports';

interface AirportPickerProps {
  id: string;
  label: string;
  value: string;
  onChange: (iata: string) => void;
  error?: string;
  placeholder?: string;
}

export function AirportPicker({
  id,
  label,
  value,
  onChange,
  error,
  placeholder = 'Search city or airport code (e.g. RUH)',
}: AirportPickerProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const wrapperRef = useRef<HTMLDivElement>(null);
  const selectedAirport: Airport | undefined = value ? findAirport(value) : undefined;

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const matches = searchAirports(query).slice(0, 12);

  return (
    <div ref={wrapperRef} className="relative space-y-1.5">
      <label htmlFor={id} className="block text-sm font-display font-bold text-[#1D2766]">
        {label}
      </label>

      <button
        id={id}
        type="button"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => {
          setOpen((o) => !o);
          setQuery('');
        }}
        className={`w-full px-4 py-3.5 rounded-2xl bg-white border text-left flex items-center justify-between gap-3 transition-colors ${
          error
            ? 'border-[#DC2626]'
            : open
            ? 'border-[#1D2766] ring-2 ring-[#1D2766]/15'
            : 'border-[#B8E3DC] hover:border-[#1D2766]'
        }`}
      >
        {selectedAirport ? (
          <div className="min-w-0 flex items-center gap-2.5">
            <span className="font-mono font-bold text-sm px-2 py-0.5 rounded-md bg-[#EAFBF8] border border-[#B8E3DC] text-[#1D2766] shrink-0">
              {selectedAirport.iata}
            </span>
            <span className="text-sm font-medium text-[#1D2766] truncate">
              {selectedAirport.city}, {selectedAirport.country}
            </span>
          </div>
        ) : (
          <span className="text-sm text-[#6B7699] truncate">{placeholder}</span>
        )}
        <ChevronDown
          className={`w-4 h-4 text-[#4A5578] shrink-0 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="absolute z-30 left-0 right-0 mt-1.5 bg-white rounded-2xl border border-[#B8E3DC] shadow-xl overflow-hidden">
          <div className="p-2.5 border-b border-[#E2F3F0] bg-[#F6FCFB]">
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type RUH, Riyadh, London, Paris..."
              aria-label={`Search ${label}`}
              className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBE7E2] text-sm text-[#1D2766] placeholder:text-[#6B7699] focus:outline-2 focus:outline-[#1D2766]"
            />
          </div>
          <ul
            role="listbox"
            aria-label={`${label} options`}
            className="max-h-60 overflow-y-auto divide-y divide-[#F1FAF8]"
          >
            {matches.length === 0 ? (
              <li className="px-4 py-4 text-xs text-[#4A5578] text-center">
                No airports matched &ldquo;{query}&rdquo;. Try an IATA code like RUH, JED, LHR, or DXB.
              </li>
            ) : (
              matches.map((airport) => (
                <li key={airport.iata}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={airport.iata === value}
                    onClick={() => {
                      onChange(airport.iata);
                      setOpen(false);
                    }}
                    className={`w-full px-4 py-2.5 text-left flex items-center justify-between gap-3 hover:bg-[#EAFBF8] transition-colors ${
                      airport.iata === value ? 'bg-[#EAFBF8]' : ''
                    }`}
                  >
                    <div className="min-w-0 flex items-center gap-2.5">
                      <MapPin className="w-3.5 h-3.5 text-[#0F766E] shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#1D2766] truncate">
                          {airport.city}, {airport.country}
                        </p>
                        <p className="text-xs text-[#4A5578] truncate">{airport.name}</p>
                      </div>
                    </div>
                    <span className="font-mono font-bold text-xs text-[#1D2766] bg-[#F6FCFB] px-2 py-1 rounded-md border border-[#CBE7E2] shrink-0">
                      {airport.iata}
                    </span>
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      )}

      {error && (
        <p role="alert" className="text-xs font-medium text-[#B91C1C]">
          {error}
        </p>
      )}
    </div>
  );
}
