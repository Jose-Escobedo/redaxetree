'use client';

import { Phone } from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="px-6 py-20 md:px-12 max-w-5xl mx-auto text-[#1A1A1A]">
      <h2 className="text-4xl md:text-5xl font-extrabold mb-8 text-center">
        About Red Axe Tree Services
      </h2>
      
      <p className="text-lg leading-relaxed mb-6 text-center md:text-left">
        Red Axe Tree Services provides professional tree removal, trimming, and stump grinding for homeowners and businesses across Los Angeles and surrounding areas.
      </p>
      
      <p className="text-lg leading-relaxed mb-6 text-center md:text-left">
        We specialize in safe, efficient work using proper equipment and experienced crews. Whether it is a hazardous removal or routine maintenance, we focus on doing the job right the first time.
      </p>
      
      <p className="text-lg leading-relaxed mb-10 text-center md:text-left">
        Fully licensed and insured, we take safety seriously and treat every property with respect. No shortcuts, no surprises, just solid work you can rely on.
      </p>

      <a
        href="tel:+18188095041"
        className="block w-full bg-[#B11217] hover:bg-[#8E0E12] text-white font-bold py-5 px-6 text-center text-lg md:text-xl rounded-md shadow-lg transition flex flex-col items-center gap-2 md:flex-row md:justify-center md:gap-3"
      >
        <Phone className="w-8 h-8 md:w-6 md:h-6" />
        <span>Call now for a free estimate</span>
      </a>
    </section>
  );
}
