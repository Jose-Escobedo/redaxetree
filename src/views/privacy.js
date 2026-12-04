import { site } from '@/config/site';

// Based on the previous site's policy. Added: optional job photos, the form processor
// (Vercel + Resend) and Google Analytics, which is only described while a GA ID is configured.
export function PrivacyContent() {
  const analytics = Boolean(site.gaId);
  return (
    <div className="prose">
      <p className="prose__meta">Last updated: {site.privacyLastUpdated.en}</p>

      <p>
        {site.name} (“we,” “our,” or “us”) values your privacy and is committed to protecting any personal information
        you provide to us. This Privacy Policy explains how we collect, use, and safeguard your information when you visit
        our website or contact us for services.
      </p>

      <h2>Information We Collect</h2>
      <p>We may collect personal information that you voluntarily provide to us, including:</p>
      <ul>
        <li>Your name</li>
        <li>Phone number and email address</li>
        <li>The city, ZIP code or address of the property</li>
        <li>Details about the tree work you need</li>
        <li>Photos of the trees or the area, if you choose to attach them to an estimate request</li>
      </ul>
      {analytics && (
        <p>
          We also collect anonymous information about how visitors use the website, such as the pages viewed, through
          Google Analytics (see below).
        </p>
      )}

      <h2>How We Use Your Information</h2>
      <p>The information we collect is used solely to:</p>
      <ul>
        <li>Respond to inquiries and service requests</li>
        <li>Provide estimates and schedule services</li>
        <li>Communicate with you about ongoing or completed work</li>
        <li>Improve our website and customer experience</li>
      </ul>

      <h2>Information Sharing</h2>
      <p>
        We do not sell, rent, or trade your personal information to third parties. Your information is only shared when
        necessary to provide services, to operate this website, or to comply with legal obligations.
      </p>

      <h2>How the Estimate Form Works</h2>
      <p>
        When you send the estimate form, your request is emailed to us through Vercel, the company that hosts this
        website, and Resend, the service that delivers the email. Photos you attach are stored privately by Vercel and
        shared with us as links that are not listed in search engines. We use them only to understand and quote your job.
      </p>

      {analytics ? (
        <>
          <h2>Cookies &amp; Google Analytics</h2>
          <p>
            This website uses Google Analytics to understand how visitors use the site. Google Analytics uses cookies to
            collect anonymous data such as pages viewed, time on the site and general location. It does not identify you
            personally. You can opt out by installing the{' '}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
              Google Analytics Opt-out Browser Add-on
            </a>
            .
          </p>
        </>
      ) : (
        <>
          <h2>Cookies</h2>
          <p>This website does not use advertising or analytics cookies.</p>
        </>
      )}

      <h2>Data Security</h2>
      <p>
        We take reasonable measures to protect your personal information from unauthorized access, misuse, or disclosure.
        However, no method of transmission over the internet is 100% secure.
      </p>

      <h2>Your Choices</h2>
      <p>
        You may choose not to provide personal information, but doing so may limit our ability to respond to your inquiry
        or provide services. You can ask us at any time to update or delete the information you sent us.
      </p>

      <h2>Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated date.
      </p>

      <h2>Contact Us</h2>
      <p>
        If you have any questions about this Privacy Policy or how your information is handled, call us at{' '}
        <a href={site.phoneHref}>{site.phoneDisplay}</a>
        {site.email && (
          <>
            {' '}or email <a href={`mailto:${site.email}`}>{site.email}</a>
          </>
        )}
        .
      </p>
    </div>
  );
}
