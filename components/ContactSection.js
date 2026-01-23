'use client';

import { Mail, MapPin, Phone, Globe } from 'lucide-react';

export default function ContactSection() {
  return (
    <section className="bg-white/90 rounded-xl shadow-md p-8 text-gray-900">
      <h2 className="text-3xl font-bold mb-6 text-center">
        Contact Red Axe Tree Services
      </h2>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <div className="min-w-[1.75rem] scale-110 text-[var(--gold)]">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Phone</h3>
              <a href="tel:+18188095041" className="hover:underline block">
                (818) 809-5041
              </a>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="min-w-[1.75rem] scale-110 text-[var(--gold)]">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Email</h3>
              <a
                href="mailto:redaxetreeservices@gmail.com"
                className="hover:underline block"
              >
                redaxetreeservices@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="min-w-[1.75rem] scale-110 text-[var(--gold)]">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Location</h3>
              <p className="leading-tight">
                Serving residential and commercial properties<br />
                Based in Los Angeles, CA
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="min-w-[1.75rem] scale-110 text-[var(--gold)]">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Service Areas</h3>
              <p className="leading-tight">
                Los Angeles, Pasadena, Glendale, Burbank, San Fernando Valley,
                Hollywood, Silver Lake, Santa Monica, and surrounding areas.
              </p>
            </div>
          </div>
        </div>

        <div className="w-full h-72 md:h-auto rounded-lg overflow-hidden shadow-inner">
          <iframe
            src="https://www.google.com/maps?q=Los+Angeles+CA&output=embed"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
