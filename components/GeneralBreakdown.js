'use client';

import Link from 'next/link';

export default function GeneralBreakdown() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 md:py-24 w-full">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl font-bold mb-2 text-[var(--accent-dark)]">
          Tree Care You Can Rely On
        </h2>
        <h3 className="text-xl font-semibold mb-4 text-[#4b463d]">
          Red Axe Tree Services, Los Angeles
        </h3>
        <p className="text-[#444]">
          At Red Axe Tree Services, we provide professional, dependable tree care for
          homeowners and businesses across Los Angeles and surrounding areas. From
          routine trimming to full removals, our goal is to keep your property safe,
          clean, and looking its best.
        </p>
      </div>

      <div className="flex flex-col md:flex-row md:items-start md:space-x-16">
        <div className="md:flex-1 mb-12 md:mb-0">
          <h4 className="text-lg font-semibold mb-4 text-[#4b463d]">
            Services We Commonly Handle:
          </h4>
          <ul className="list-disc list-inside text-[#444] space-y-2">
            <li>Tree Removal (Small & Large Trees)</li>
            <li>Tree Trimming & Pruning</li>
            <li>Dead or Hazardous Tree Removal</li>
            <li>Storm Damage Cleanup</li>
            <li>Overgrown Tree & Branch Clearing</li>
            <li>Palm Tree Trimming & Skinning</li>
            <li>Lot & Property Clearing</li>
            <li>Preventative Tree Maintenance</li>
            <li>Emergency Tree Services</li>
          </ul>
        </div>

        <div className="md:flex-1 flex flex-col justify-between">
          <p className="mb-8 text-[#444]">
            Every property is different, and every tree presents its own challenges.
            That&apos;s why we take a careful, hands-on approach to every job. Whether
            you&apos;re dealing with a dangerous tree, overgrowth, or just routine
            maintenance, our team is equipped to get the job done safely and efficiently.
          </p>
          <Link href="/about">
            <button className="cursor-pointer bg-[var(--accent-dark)] hover:bg-[#4b463d] text-white font-semibold py-3 px-8 rounded shadow-md transition self-start">
              Learn More About Our Company
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
