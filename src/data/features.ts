/**
 * Feature flags for temporarily hidden UI.
 * Flip a flag to `true` to bring the feature back.
 * (Projects are toggled individually via `isVisible` in src/assets/projects.json.)
 */
export const FEATURES = {
  /** "Resume" button in the navbar (desktop) and "Download Resume" in the mobile menu. */
  navbarResume: false,
  /** "Download CV" button in the home page hero. */
  heroDownloadCv: false,
  /** "Open to Work" badge on the profile image card. */
  openToWorkBadge: false,
  /** "Get In Touch" contact section on the home page (and the navbar "Contact" link to it). */
  contactSection: false,
  /** Footer "Download CV" link. When false, the footer heading reads "Contact" instead of "Contact & Resume". */
  footerDownloadCv: false,
  /** Floating "Configure Inquiry" button and drawer (bottom-right corner). */
  inquiryWidget: false,
} as const;
