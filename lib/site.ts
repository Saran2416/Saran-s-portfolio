/**
 * Site-wide content shared by several components (header, footer, contact,
 * hero, work). Keeping it in one place means contact details and section
 * ids cannot drift apart between the navigation and the pages they link to.
 */

/** Anchor targets for the section navigation, in page order. */
export const NAV_LINKS: ReadonlyArray<readonly [label: string, id: string]> = [
  ['About', 'about'],
  ['Work', 'work'],
  ['Stack', 'stack'],
  ['Journey', 'journey'],
  ['Contact', 'contact'],
];

export const site = {
  email: 'sarithasaran875@gmail.com',
  phoneDisplay: '+91 91506 89857',
  phoneHref: 'tel:+919150689857',
  github: 'https://github.com/Saran2416',
  location: 'Coimbatore, Tamil Nadu',
} as const;