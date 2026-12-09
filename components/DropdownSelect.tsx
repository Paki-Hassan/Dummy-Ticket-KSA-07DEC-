'use client';

import { useState, useRef, useEffect, type KeyboardEvent } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface DropdownOption<T extends string = string> {
  value: T;
  label: string;
  description?: string;
}

interface DropdownSelectProps<T extends string = string> {
  id: string;
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: ReadonlyArray<DropdownOption<T>>;
  error?: string;
  placeholder?: string;
  compact?: boolean;
}

export function DropdownSelect<T extends string = string>({
  id,
  label,
  value,
  onChange,
  options,
  error,
  placeholder = 'Select an option',
  compact = false,
}: DropdownSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() => {
    const idx = options.findIndex((o) => o.value === value);
    return idx >= 0 ? idx : 0;
  });
  const wrapperRef = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleToggle = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        const idx = options.findIndex((o) => o.value === value);
        setActiveIndex(idx >= 0 ? idx : 0);
      }
      return next;
    });
  };

  const selectOption = (opt: DropdownOption<T>) => {
    onChange(opt.value);
    setOpen(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (!open && (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      const idx = options.findIndex((o) => o.value === value);
      setActiveIndex(idx >= 0 ? idx : 0);
      setOpen(true);
      return;
    }
    if (!open) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % options.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + options.length) % options.length);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const opt = options[activeIndex];
      if (opt) selectOption(opt);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
    }
  };

  return (
    <div ref={wrapperRef} className="relative space-y-1.5">
      <label htmlFor={id} className="block text-sm font-display font-bold text-[#1D2766]">
        {label}
      </label>

      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={`${id}-listbox`}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        className={`w-full ${
          compact ? 'min-h-[46px] py-2.5' : 'min-h-[50px] py-3'
        } px-4 rounded-2xl bg-white border-[1.5px] flex items-center justify-between gap-2.5 text-start transition-colors cursor-pointer focus:outline-none ${
          error
            ? 'border-[#DC2626]'
            : open
            ? 'border-[#0F766E] ring-2 ring-[#0F766E]/15'
            : 'border-[#B8E3DC] hover:border-[#0F766E]'
        }`}
      >
        <span
          className={`text-sm truncate ${
            selected ? 'font-semibold text-[#1D2766]' : 'text-[#94A3B8]'
          }`}
        >
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#4A5578] shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180 text-[#0F766E]' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="absolute z-40 left-0 right-0 mt-1.5 bg-white rounded-2xl border border-[#CBD5E1] shadow-[0_14px_34px_-10px_rgba(29,39,102,0.16)] overflow-hidden">
          <ul
            id={`${id}-listbox`}
            role="listbox"
            aria-label={label}
            className="max-h-72 overflow-y-auto divide-y divide-[#F1F5F9]"
          >
            {options.map((opt, idx) => {
              const isSelected = opt.value === value;
              const isActive = idx === activeIndex;
              return (
                <li key={opt.value}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      selectOption(opt);
                    }}
                    className={`w-full px-4 py-3 text-start flex items-center justify-between gap-3 transition-colors ${
                      isActive || isSelected
                        ? 'bg-[#F0FAF8]'
                        : 'bg-white hover:bg-[#F7FCFB]'
                    }`}
                  >
                    <div className="min-w-0 leading-tight">
                      <p
                        className={`text-sm text-[#1D2766] truncate ${
                          isSelected ? 'font-bold' : 'font-medium'
                        }`}
                      >
                        {opt.label}
                      </p>
                      {opt.description && (
                        <p className="text-xs text-[#8A96B2] truncate mt-0.5">
                          {opt.description}
                        </p>
                      )}
                    </div>
                    {isSelected && (
                      <Check
                        className="w-4 h-4 text-[#0F766E] shrink-0"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </li>
              );
            })}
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
