export default function AccessibilityContent() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-16 space-y-10 text-gray-900">
      <h1 className="text-4xl font-bold mb-8 text-center">
        Accessibility Statement
      </h1>

      <p>
        Red Axe Tree Services is committed to ensuring digital accessibility for
        all users, including individuals with disabilities. We strive to provide
        an inclusive and user-friendly experience for everyone who visits our
        website.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        Measures to support accessibility
      </h2>
      <p>
        We follow best practices and the Web Content Accessibility Guidelines
        (WCAG) 2.1 to improve accessibility. This includes the use of semantic
        HTML, sufficient color contrast, keyboard navigation, and screen reader
        compatibility.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        Limitations and alternatives
      </h2>
      <p>
        While we strive to make this website accessible, some content or features
        may not be fully accessible at all times. We are continually working to
        improve accessibility and usability across the site.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        Contact for accessibility support
      </h2>
      <p>
        If you experience any difficulty using this website or have questions
        regarding accessibility, please contact us:
      </p>

      <div className="bg-gray-50 p-4 rounded-md max-w-md mx-auto my-4 text-center">
        <p><strong>Red Axe Tree Services</strong></p>
        <p>Phone: (818) 809-5041</p>
        <p>
          Email:{' '}
          <a
            href="mailto:redaxetreeservices@gmail.com"
            className="text-[var(--cta)] hover:underline"
          >
            redaxetreeservices@gmail.com
          </a>
        </p>
      </div>

      <p className="mt-6 italic text-sm text-gray-600 text-center">
        Website developed by{' '}
        <a
          href="https://pulsecraftweb.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--gold)] hover:underline"
        >
          PulseCraftWeb
        </a>
        .
      </p>
    </section>
  );
}
