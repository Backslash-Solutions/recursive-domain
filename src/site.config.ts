/** Everything about the company that may change lives here. */
export const site = {
  name: 'Recursive Domain',
  url: 'https://recursivedomain.com',
  description: 'Recursive Domain builds custom reinforcement learning environments around enterprise workflows and trains open-weight models in them.',
  email: 'outreach@recursivedomain.com',
  /** TODO: add social links as { label, href }. Nothing is shown while this is empty. */
  social: [] as { label: string; href: string }[],
  /**
   * The philosophy page is hidden until its text is written.
   * To publish it: write the text in src/app/_philosophy/page.tsx, rename that folder to `philosophy`, and set this to true.
   */
  showPhilosophy: false,
};

export const contactHref = `mailto:${site.email}`;
