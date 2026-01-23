'use client';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center px-6"
      style={{
        backgroundImage: `url('https://firebasestorage.googleapis.com/v0/b/tortas-bffc7.appspot.com/o/redaxehero.jpg?alt=media&token=f9995300-fca6-47dc-b13a-895660461b12')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative max-w-3xl text-left text-[#F2EFEA] mt-30 sm:mt-0">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6">
          Tree Removal & Trimming Done
          <span className="block text-[#B11217]">
            Right the First Time
          </span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl mb-8 text-[#E5E1DA]">
          Tree services for removals, trimming, stump grinding, and emergency
          work across Los Angeles and surrounding areas.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="tel:+18188095041"
            className="inline-flex items-center justify-center bg-[#B11217] text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-[#8E0E12] transition"
          >
            Call Now (818) 809-5041
          </a>

          <a
            href="/contact"
            className="inline-flex items-center justify-center border-2 border-[#F2EFEA] text-[#F2EFEA] px-8 py-4 rounded-md font-bold text-lg hover:bg-[#F2EFEA] hover:text-[#1A1A1A] transition"
          >
            Get a Free Estimate
          </a>
        </div>
      </div>
    </section>
  );
}
