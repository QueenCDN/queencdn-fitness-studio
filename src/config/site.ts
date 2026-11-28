/**
 * Site configuration — the ONLY file to edit when starting a new project.
 * Everything SEO-related (meta tags, Open Graph, schema.org, sitemap, robots.txt) reads from here.
 */

export type BusinessType =
  | 'Organization'
  | 'LocalBusiness'
  | 'Dentist'
  | 'MedicalClinic'
  | 'BeautySalon'
  | 'HairSalon'
  | 'Restaurant'
  | 'CafeOrCoffeeShop'
  | 'RealEstateAgent'
  | 'Hotel'
  | 'LodgingBusiness'
  | 'HomeAndConstructionBusiness'
  | 'GeneralContractor'
  | 'EducationalOrganization'
  | 'ExerciseGym'
  | 'SportsActivityLocation'
  | 'LegalService'
  | 'Attorney'
  | 'SoftwareApplication';

export const site = {
  /** Brand name, used in titles and schema.org */
  name: 'Pulse Studio',
  /** Production URL without trailing slash */
  url: 'https://pulse-fonerge.netlify.app',
  /** Title pattern: %s is replaced with the page title */
  titleTemplate: '%s — Pulse Studio',
  /** Default title for the home page */
  defaultTitle: 'Pulse Studio — Small-Group Training in Lisbon',
  /** Default meta description (140–160 characters) */
  description:
    'Boutique fitness studio in Bairro Alto, Lisbon. Strength, HIIT, boxing and yoga in groups of 12 with coaches who know your name. First class is free.',
  /** HTML lang attribute */
  lang: 'en',
  /** Open Graph locale */
  locale: 'en_US',
  /** Default social preview image (1200×630), path inside /public */
  ogImage: '/og-default.png',
  /** Theme color for mobile browsers */
  themeColor: '#0E0E0C',
  /** Paths that get noindex and are excluded from the sitemap */
  noindexPaths: ['/thanks', '/404'],

  /** Business info for schema.org. Remove fields you don't need. */
  business: {
    type: 'ExerciseGym' as BusinessType,
    legalName: 'Pulse Studio Lisboa, Lda.',
    phone: '+351 912 448 307',
    email: 'hello@pulsestudio.pt',
    priceRange: '€€',
    address: {
      street: 'Rua da Rosa 212',
      city: 'Lisboa',
      region: 'Lisboa',
      postalCode: '1200-385',
      country: 'PT', // ISO country code
    },
    geo: {
      lat: 38.7141,
      lng: -9.1462,
    },
    /** schema.org opening hours, e.g. 'Mo-Fr 09:00-19:00' */
    openingHours: ['Mo-Fr 06:30-21:30', 'Sa 08:00-14:00', 'Su 09:00-12:00'],
  },

  /**
   * Social profiles. Demo site: links are placeholders ('#').
   * Only real http(s) links are passed to schema.org sameAs.
   */
  social: {
    instagram: '#',
    facebook: '#',
    youtube: '#',
    whatsapp: 'https://wa.me/351912448307',
  },
};

export type Site = typeof site;
