'use client';

import { ShieldCheck, Trees, Truck, HardHat } from 'lucide-react';

export default function AboutWhySection() {
  const values = [
    {
      title: 'Safety Comes First',
      description:
        'Tree work is dangerous. We follow clear safety procedures on every job to protect your home, your property, and our crew.',
      icon: ShieldCheck,
    },
    {
      title: 'Experienced Crew',
      description:
        'Our team has hands-on experience handling everything from routine trimming to complex removals.',
      icon: HardHat,
    },
    {
      title: 'Professional Equipment',
      description:
        'We use professional-grade equipment designed for controlled removals, clean cuts, and efficient results.',
      icon: Truck,
    },
    {
      title: 'Respect for Your Property',
      description:
        'We work carefully around your home, landscaping, and structures, and leave the site clean when the job is complete.',
      icon: Trees,
    },
  ];

  return (
    <section className="bg-[#1A1A1A] text-[#F2EFEA] py-20 px-6">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-[#B11217]">
          Why Homeowners Choose Red Axe
        </h2>
        <p className="text-lg md:text-xl text-[#CFCAC2] leading-relaxed">
          We focus on safe, professional tree services backed by experience,
          the right equipment, and respect for your property.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {values.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="bg-[#F2EFEA] text-[#1A1A1A] rounded-lg p-8 text-center shadow-lg"
            >
              <Icon className="w-12 h-12 mx-auto mb-4 text-[#B11217]" />
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-sm leading-relaxed">{item.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
