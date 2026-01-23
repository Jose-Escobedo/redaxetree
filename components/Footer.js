import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-[#F2EFEA] py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="https://firebasestorage.googleapis.com/v0/b/tortas-bffc7.appspot.com/o/redaxeWITHOUTBG.png?alt=media&token=7bb75e39-645a-4ef5-b3c7-cfcbe9054843"
            alt="Red Axe Tree Services Logo"
            width={160}
            height={55}
            priority
          />
        </Link>

        {/* Copyright */}
        <p className="text-sm text-center md:text-left text-[#CFCAC2]">
          © {new Date().getFullYear()} Red Axe Tree Services. All rights reserved.
        </p>

        {/* Links + Phone */}
        <div className="flex flex-wrap items-center justify-center md:justify-end gap-6 text-sm font-medium">
          <Link
            href="/privacy-policy"
            className="hover:text-[#1F4D2B] transition"
          >
            Privacy Policy
          </Link>
          <Link
            href="/accessibility"
            className="hover:text-[#1F4D2B] transition"
          >
            Accessibility
          </Link>
          <a
            href="tel:+18188095041"
            className="text-[#B11217] font-bold hover:text-[#8E0E12] transition"
          >
            (818) 809-5041
          </a>
        </div>
      </div>

      {/* Developer Credit */}
      <div className="mt-8 text-center text-xs text-[#9C978F]">
        Website developed by{' '}
        <a
          href="https://pulsecraftweb.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#1F4D2B] underline underline-offset-2 transition"
        >
          PulseCraftWeb
        </a>
      </div>
    </footer>
  );
}
