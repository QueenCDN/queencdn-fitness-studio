export interface Plan {
  id: 'drop-in' | 'eight' | 'unlimited';
  name: string;
  price: number;
  /** Shown after the price */
  per: string;
  summary: string;
  features: string[];
  highlight?: boolean;
  badge?: string;
  cta: string;
}

export const plans: Plan[] = [
  {
    id: 'drop-in',
    name: 'Drop-in',
    price: 18,
    per: 'class',
    summary: 'Any class, any day. Good for visitors and busy months.',
    features: ['Any class type', 'Book up to 7 days ahead', 'Towel, lockers and showers', 'Hand wraps for rent (€2)'],
    cta: 'Book a class',
  },
  {
    id: 'eight',
    name: '8 Classes',
    price: 119,
    per: 'month',
    summary: 'Two classes a week — the rhythm most members stick with.',
    features: [
      'All class types',
      'Book up to 14 days ahead',
      'Unused classes roll over for one month',
      '1 free guest pass per month',
      'Towel, lockers and showers',
    ],
    highlight: true,
    badge: 'Most picked',
    cta: 'Start with 8',
  },
  {
    id: 'unlimited',
    name: 'Unlimited',
    price: 169,
    per: 'month',
    summary: 'Train every day you want. For people who are all in.',
    features: [
      'Unlimited classes',
      'Book up to 14 days ahead',
      'Monthly progress check with a coach',
      '2 free guest passes per month',
      '10% off at the desk (wraps, gloves, drinks)',
    ],
    cta: 'Go unlimited',
  },
];

/** Shared terms shown under the plans */
export const planTerms = [
  'No joining fee and no annual contract',
  'Freeze your plan for up to 30 days a year',
  'Cancel any time with 14 days’ notice',
  'Students under 26: 10% off monthly plans',
];

/** "What's included" comparison: true / false or a short value per plan (drop-in, eight, unlimited) */
export const comparison: { label: string; values: [string | boolean, string | boolean, string | boolean] }[] = [
  { label: 'Classes', values: ['1', '8 / month', 'Unlimited'] },
  { label: 'Price per class', values: ['€18', '€14.88', 'from €5.63*'] },
  { label: 'All six class types', values: [true, true, true] },
  { label: 'Booking window', values: ['7 days', '14 days', '14 days'] },
  { label: 'Unused classes roll over', values: [false, '1 month', '—'] },
  { label: 'Guest passes', values: [false, '1 / month', '2 / month'] },
  { label: 'Progress check with a coach', values: [false, false, 'Monthly'] },
  { label: 'Desk discount', values: [false, false, '10%'] },
  { label: 'Towel, lockers, showers', values: [true, true, true] },
];

export const comparisonNote = '*Based on 30 classes a month. Most Unlimited members train 4–5 times a week.';
