'use client';

import { useState } from 'react';

const servicesDetails = {
  'Tree Services': {
    title: 'Tree Services',
    tabs: {
      'Tree Removal': {
        description: `Tree removal is necessary when a tree becomes hazardous, diseased, dead, or interferes with structures or power lines.\n\nOur team evaluates each situation carefully and removes trees safely using professional equipment and proven techniques.`,
        keyFeatures: [
          'Safe and controlled removal methods',
          'Ideal for dead, dying, or hazardous trees',
          'Protects nearby structures and landscaping',
          'Cleanup and debris removal included',
        ],
      },

      'Tree Trimming & Pruning': {
        description: `Tree trimming and pruning improve the health, appearance, and safety of your trees.\n\nRegular maintenance helps prevent storm damage, removes dead branches, and promotes healthy growth.`,
        keyFeatures: [
          'Improves tree health and structure',
          'Reduces risk from falling limbs',
          'Enhances curb appeal',
          'Seasonal and routine maintenance options',
        ],
      },

      'Stump Grinding': {
        description: `After a tree is removed, stumps can be unsightly and hazardous.\n\nStump grinding removes the visible portion of the stump, allowing the area to be safely used or replanted.`,
        keyFeatures: [
          'Eliminates tripping hazards',
          'Prevents pest infestations',
          'Minimal impact on surrounding landscape',
          'Fast and efficient service',
        ],
      },

      'Emergency Tree Service': {
        description: `Storms and unexpected events can cause trees to fall or become unstable.\n\nWe provide prompt emergency tree services to help secure your property and remove dangerous trees or limbs.`,
        keyFeatures: [
          'Rapid response for storm damage',
          'Removal of fallen or leaning trees',
          'Property safety prioritized',
          'Available for urgent situations',
        ],
      },

      'Lot & Land Clearing': {
        description: `Lot and land clearing prepares your property for construction, landscaping, or general cleanup.\n\nWe remove trees, brush, and debris efficiently while respecting surrounding areas.`,
        keyFeatures: [
          'Clears land for residential or commercial use',
          'Removes brush, small trees, and debris',
          'Efficient and organized process',
          'Customized to property needs',
        ],
      },
    },
  },
};

const mainService = servicesDetails['Tree Services'];
const tabNames = Object.keys(mainService.tabs);

export default function ServicesDetailTabs() {
  const [selectedTab, setSelectedTab] = useState(tabNames[0]);
  const tab = mainService.tabs[selectedTab];

  return (
    <section className="max-w-6xl mx-auto px-6 py-20 md:py-28">
      <h2 className="text-3xl font-bold text-[#1f3d2b] mb-10 text-center">
        {selectedTab}
      </h2>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Tabs */}
        <nav className="md:w-1/3 bg-white/80 backdrop-blur rounded-xl shadow-xl overflow-hidden">
          <ul className="divide-y divide-gray-200">
            {tabNames.map((name) => (
              <li
                key={name}
                onClick={() => setSelectedTab(name)}
                className={`cursor-pointer px-6 py-4 transition font-medium ${
                  selectedTab === name
                    ? 'bg-[#1f3d2b] text-white'
                    : 'hover:bg-[var(--accent-light)] text-[#1f3d2b]'
                }`}
              >
                {name}
              </li>
            ))}
          </ul>
        </nav>

 <article className="md:w-2/3 bg-white/80 backdrop-blur rounded-xl shadow-xl p-8 transition-all duration-500 ease-in-out">
  {tab && (
    <>
      <p className="mb-6 whitespace-pre-line text-gray-800">
        {tab.description}
      </p>

      <h4 className="font-semibold text-lg text-[#1f3d2b] mb-2">
        Key features include:
      </h4>

      <ul className="list-disc list-inside space-y-2 text-gray-700">
        {tab.keyFeatures.map((feature, i) => (
          <li key={i}>{feature}</li>
        ))}
      </ul>
    </>
  )}
</article>

      </div>
    </section>
  );
}
