'use client';

import Link from 'next/link';
import { MapPin } from 'lucide-react';

export default function ServiceAreasContent() {
  const areas = [
    'Los Angeles',
    'San Fernando Valley',
    'Burbank',
    'Glendale',
    'Pasadena',
    'North Hollywood',
    'Studio City',
    'Sherman Oaks',
    'Van Nuys',
    'Encino',
    'Woodland Hills',
    'Calabasas',
    'Santa Monica',
    'West Hollywood',
    'Hollywood',
    'Downtown Los Angeles',
  ];

  return (
    <section className="bg-[#fdfcf9] px-6 py-20 md:py-28">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-[var(--accent-dark)] mb-4">
          Service Areas
        </h2>
        <p className="text-[#4b463d] max-w-2xl mx-auto mb-12 text-lg">
          Red Axe Tree Services proudly serves homeowners and businesses throughout
          Los Angeles and surrounding communities. If you&apos;re unsure whether we
          service your area, just give us a call.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 text-left">
          {areas.map((area, index) => (
            <div
              key={index}
              className="flex items-center space-x-3 bg-white border border-[#eae7df] rounded-xl px-4 py-3 shadow-sm hover:shadow-md transition"
            >
              <MapPin className="w-5 h-5 text-[var(--accent-dark)] flex-shrink-0" />
              <span className="text-[#444] font-medium">{area}</span>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <Link href="/contact">
            <button className="cursor-pointer bg-[var(--accent-dark)] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#163022] transition shadow-md">
              Request a Free Estimate
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
