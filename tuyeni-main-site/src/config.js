/**
 * URL of the Grok-built e-hailing site, deployed as a separate project.
 * The ride site source does not define a canonical public URL (see src/lib/site.ts
 * and src/lib/og/site.json), so this defaults to a placeholder until
 * VITE_EHAILING_URL is set at build time.
 */
export const EHAILING_URL =
  import.meta.env.VITE_EHAILING_URL || '/ride-site-not-deployed-yet';

/** Deep link into the ride site, e.g. ehailingLink('/drive') or ehailingLink('/#rides'). */
export const ehailingLink = (path = '') =>
  `${EHAILING_URL.replace(/\/$/, '')}${path && !path.startsWith('/') ? `/${path}` : path}`;
