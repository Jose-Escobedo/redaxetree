'use client';

import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Link as ScrollLink } from 'react-scroll';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  const handleMobileClick = () => setMenuOpen(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#1A1A1A] text-[#F2EFEA] px-6 py-4 z-50 shadow-lg flex justify-between items-center">
      
      {/* Logo */}
      {isHome ? (
        <ScrollLink
          to="hero"
          smooth
          duration={500}
          offset={-80}
          className="cursor-pointer"
        >
          <Image
            src="https://firebasestorage.googleapis.com/v0/b/tortas-bffc7.appspot.com/o/redaxeWITHOUTBG.png?alt=media&token=7bb75e39-645a-4ef5-b3c7-cfcbe9054843"
            alt="Red Axe Tree Services Logo"
            width={150}
            height={150}
            priority
          />
        </ScrollLink>
      ) : (
        <Link href="/">
          <Image
            src="https://firebasestorage.googleapis.com/v0/b/tortas-bffc7.appspot.com/o/redaxeWITHOUTBG.png?alt=media&token=7bb75e39-645a-4ef5-b3c7-cfcbe9054843"
            alt="Red Axe Tree Services Logo"
            width={150}
            height={150}
            priority
          />
        </Link>
      )}

      {/* Desktop Menu */}
      <div className="hidden xl:flex items-center space-x-10 text-base font-semibold uppercase tracking-wide">
        <Link href="/about" className="hover:text-[#1F4D2B] transition">
          About
        </Link>
        <Link href="/services" className="hover:text-[#1F4D2B] transition">
          Services
        </Link>
        <Link href="/service-areas" className="hover:text-[#1F4D2B] transition">
          Service Areas
        </Link>
        <Link href="/contact" className="hover:text-[#1F4D2B] transition">
          Contact
        </Link>

        <a
          href="tel:+18188095041"
          className="flex items-center gap-2 bg-[#B11217] text-white px-5 py-2 rounded-md hover:bg-[#8E0E12] transition font-bold"
        >
          <Phone size={18} />
          <span>(818) 809-5041</span>
        </a>
      </div>

      {/* Mobile Toggle */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="xl:hidden focus:outline-none"
        aria-label="Toggle menu"
      >
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#1A1A1A] text-[#F2EFEA] flex flex-col items-center space-y-6 py-8 xl:hidden border-t border-[#333]">
          <Link href="/about" onClick={handleMobileClick}>About</Link>
          <Link href="/services" onClick={handleMobileClick}>Services</Link>
          <Link href="/service-areas" onClick={handleMobileClick}>Service Areas</Link>
          <Link href="/contact" onClick={handleMobileClick}>Contact</Link>

          <a
            href="tel:+18188095041"
            className="flex items-center gap-2 bg-[#B11217] text-white px-6 py-3 rounded-md font-bold"
          >
            <Phone size={18} />
            <span>Call (818) 809-5041</span>
          </a>
        </div>
      )}
    </nav>
  );
}
