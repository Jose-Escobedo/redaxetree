'use client';

import Link from 'next/link';
import { Leaf } from 'lucide-react';

export default function ServicesPreview() {
  const services = [
    'Tree Removal',
    'Tree Trimming & Pruning',
    'Stump Grinding',
    'Emergency Tree Service',
    'Storm Damage Cleanup',
    'Lot & Land Clearing',
    'Palm Tree Service',
    'Dead or Hazardous Trees',
    'Residential Tree Care',
    'Commercial Tree Service',
    'Brush & Debris Removal',
    'Tree Health Inspections',
    'Seasonal Maintenance',
    'Root Management',
    'Custom Tree Solutions',
  ];

  return (
    <section className="relative bg-[#fdfcf9] py-20 px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-[#1f3d2b ] mb-4">
          Our Services
        </h2>

        <p className="text-[#4b463d] mb-12 max-w-2xl mx-auto text-lg">
          Red Axe Tree Services provides reliable, professional tree care for residential
          and commercial properties. From routine maintenance to urgent removals, we get
          the job done safely and efficiently.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white border border-[#eae7df] shadow-md rounded-xl p-6 flex items-center space-x-3 hover:shadow-lg transition duration-300"
            >
              <Leaf className="text-[#1f3d2b ] w-6 h-6 flex-shrink-0" />
              <span className="text-[#3f3b34] font-medium">{service}</span>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <Link href="/services">
            <button className="bg-[#1f3d2b] cursor-pointer text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition shadow-md">
              View All Services
            </button>
          </Link>
        </div>
      </div>

      {/* Soft background flourishes */}
      <div className="absolute -top-10 -left-20 w-48 h-48 bg-[#1f3d2b] opacity-5 rounded-full blur-3xl" />
      <div className="absolute -bottom-12 -right-24 w-60 h-60 bg-[#1f3d2b ] opacity-10 rounded-full blur-2xl" />
    </section>
  );
}
