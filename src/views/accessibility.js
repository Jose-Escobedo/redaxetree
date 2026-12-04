import { site } from '@/config/site';

// Based on the previous site's accessibility statement.
export function AccessibilityContent() {
  return (
    <div className="prose">
      <p>
        {site.name} is committed to making our website accessible to everyone, including people with disabilities. We
        want every visitor to be able to find our services and contact us easily.
      </p>

      <h2>What we do</h2>
      <p>
        We aim to follow the Web Content Accessibility Guidelines (WCAG) 2.1 at level AA. This site uses semantic HTML,
        text alternatives for photos, sufficient color contrast, visible focus indicators, a “skip to main content” link,
        and full keyboard navigation. Forms have labeled fields and clear error messages, and animations are turned off
        for visitors who ask their device to reduce motion.
      </p>

      <h2>Limitations</h2>
      <p>
        While we work to make every part of this website accessible, some content may not yet be fully accessible. We
        keep reviewing and improving the site.
      </p>

      <h2>Contact us</h2>
      <p>
        If something on this website doesn’t work for you, or you need information in another format, please call us at{' '}
        <a href={site.phoneHref}>{site.phoneDisplay}</a>
        {site.email && (
          <>
            {' '}or email <a href={`mailto:${site.email}`}>{site.email}</a>
          </>
        )}
        . We’ll be glad to help.
      </p>
    </div>
  );
}
