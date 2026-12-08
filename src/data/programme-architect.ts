/** Programmes that show dual specialisation (hero line + advantage card). Add a code to switch it on for that programme; CMS flag later. */
export const DUAL_PROGRAMMES = ['mba', 'mca', 'bba', 'bca', 'bcom'];
export const dualOn = (slug: string) => DUAL_PROGRAMMES.includes(slug.replace(/^online-/, ''));
