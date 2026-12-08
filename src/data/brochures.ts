/** NoPaperForms popup widget per programme: the brochure is released after the lead form (client codes). MBA's code has not been supplied yet, so it uses the general enquiry widget. */
export const brochureWidget: Record<string, string> = {
  mca: 'dfa31b2438d23a324dcb57381bd646aa',
  bba: '2db7d1c134a4e485999ccb9442bc6724',
  bca: '4f2b222c277b2eb8cc2c069555c249f6',
  bcom: 'b6e7323e6102820fb549a5af6679a46a',
};

/** Programme brochure PDFs (public/docs). Programme code = mba | mca | bba | bca | bcom. */
export const brochureHref = (code?: string) => (code && /^(mba|mca|bba|bca|bcom)$/.test(code) ? `/docs/dsu-online-${code}-brochure.pdf` : '/docs/dsu-online-mba-brochure.pdf');
