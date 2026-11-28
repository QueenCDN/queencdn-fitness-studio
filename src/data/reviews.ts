import type { ClassSlug } from './classes';

export interface Review {
  name: string;
  /** e.g. "Member since March 2025" */
  since: string;
  class: ClassSlug;
  quote: string;
  /** Big number result, e.g. "−9 kg" */
  result: string;
  resultLabel: string;
}

export const reviews: Review[] = [
  {
    name: 'Sofia Almeida',
    since: 'Member since March 2025',
    class: 'strength',
    quote: 'I came for the free class. Eight months later I deadlift 110 kg and I finally like Monday mornings.',
    result: '110 kg',
    resultLabel: 'first deadlift PR',
  },
  {
    name: 'Tomás Pereira',
    since: 'Member since 2023',
    class: 'boxing',
    quote: 'I sit at a desk all day. Rui’s boxing class is the only hour where my phone stays in the locker and my head goes quiet.',
    result: '−9 kg',
    resultLabel: 'in six months',
  },
  {
    name: 'Leonie Brandt',
    since: 'Member since January 2025',
    class: 'hiit',
    quote: 'Groups of twelve change everything. Joana corrected my squat in the first five minutes. In my old gym nobody knew my name in two years.',
    result: '3×',
    resultLabel: 'classes a week, every week',
  },
  {
    name: 'Miguel Santos',
    since: 'Member since 2022',
    class: 'yoga',
    quote: 'I joined for boxing and stayed for Maya’s yoga. My back stopped hurting and I touch my toes for the first time since school.',
    result: '0',
    resultLabel: 'back pain days this year',
  },
  {
    name: 'Ana Costa',
    since: 'Member since September 2024',
    class: 'conditioning',
    quote: 'The 06:30 crew is my favourite people in Lisbon. Dario makes the sled feel like a party. Mostly.',
    result: '10 km',
    resultLabel: 'first race, under 55 min',
  },
];
