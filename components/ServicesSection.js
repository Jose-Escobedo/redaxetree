'use client';

import { useEffect, useRef, useState } from 'react';

const allServices = [
  'Tree Removal',
  'Tree Trimming & Pruning',
  'Stump Grinding',
  'Hazardous Tree Removal',
  'Emergency Tree Service',
  'Palm Tree Trimming',
  'Dead Tree Removal',
  'Lot Clearing',
  'Brush & Debris Cleanup',
  'Storm Damage Cleanup',
  'Tree Height Reduction',
  'Crown Thinning',
  'Residential Tree Services',
  'Commercial Tree Services',
  'HOA & Property Management Work',
];

// Fade-in on scroll wrapper
function FadeInOnScroll({ children }) {
  const ref = useRef();
  const [isVisible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(ref.current);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      {children}
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section className="px-6 py-20 md:py-28 bg-[#F2EFEA]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] mb-2">
            Our Tree Services
          </h2>
          <p className="text-lg text-[#4A4A4A]">
            Professional solutions for residential and commercial properties
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {allServices.map((service, index) => (
            <FadeInOnScroll key={index}>
              <div className="h-full bg-white border border-[#DDD] rounded-lg p-6 shadow-sm text-center hover:shadow-md transition">
                <p className="text-[#1A1A1A] font-semibold">{service}</p>
              </div>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
