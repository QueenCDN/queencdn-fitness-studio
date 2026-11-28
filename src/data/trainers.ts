import type { ImageMetadata } from 'astro';
import type { ClassSlug } from './classes';
import rui from '../assets/photos/trainer-rui.jpg';
import joana from '../assets/photos/trainer-joana.jpg';
import ines from '../assets/photos/trainer-ines.jpg';
import maya from '../assets/photos/trainer-maya.jpg';
import dario from '../assets/photos/trainer-dario.jpg';

export type TrainerSlug = 'rui' | 'joana' | 'ines' | 'maya' | 'dario';

export interface Trainer {
  slug: TrainerSlug;
  name: string;
  role: string;
  specialization: string;
  bio: string;
  classes: ClassSlug[];
  /** Years coaching */
  years: number;
  certifications: string[];
  /** Short line in their own words */
  quote: string;
  photo: ImageMetadata;
  photoAlt: string;
  /** CSS object-position for the portrait crop */
  focus?: string;
}

export const trainers: Trainer[] = [
  {
    slug: 'rui',
    name: 'Rui Matos',
    role: 'Head coach & founder',
    specialization: 'Boxing',
    bio: 'Former amateur boxer from Setúbal with 40 fights behind him. Rui opened Pulse in 2021 because he wanted a gym where beginners and fighters train side by side and nobody is ignored.',
    classes: ['boxing', 'hiit'],
    years: 12,
    certifications: ['Amateur boxing coach, level 2', 'NSCA-CPT'],
    quote: 'Good technique first. The sweat comes anyway.',
    photo: rui,
    photoAlt: 'Rui Matos, head coach, smiling with arms crossed in a black T-shirt',
    focus: '50% 30%',
  },
  {
    slug: 'joana',
    name: 'Joana Reis',
    role: 'Coach',
    specialization: 'HIIT & Conditioning',
    bio: 'Ex-sprinter who ran the 400 m at national level. Joana builds intervals that feel impossible on paper and somehow work in the room. She knows exactly when you have one more round in you.',
    classes: ['hiit', 'conditioning'],
    years: 7,
    certifications: ['ACE Group Fitness Instructor', 'Precision Nutrition L1'],
    quote: 'Hard is fine. Smart and hard is better.',
    photo: joana,
    photoAlt: 'Joana Reis, HIIT coach, in a white training top with a long braid',
    focus: '50% 25%',
  },
  {
    slug: 'ines',
    name: 'Inês Carvalho',
    role: 'Coach',
    specialization: 'Strength',
    bio: 'Competitive powerlifter and physiotherapy graduate. Inês writes our four-week strength blocks and is the reason so many members now deadlift more than their body weight.',
    classes: ['strength', 'mobility'],
    years: 8,
    certifications: ['BSc Physiotherapy', 'National powerlifting referee'],
    quote: 'Strong is a skill. We practise it.',
    photo: ines,
    photoAlt: 'Inês Carvalho, strength coach, stretching her arm in a bright studio',
    focus: '50% 20%',
  },
  {
    slug: 'maya',
    name: 'Maya Lindqvist',
    role: 'Coach',
    specialization: 'Yoga & Mobility',
    bio: 'Swedish-born yoga teacher who moved to Lisbon for the light and stayed for the people. Maya’s classes are calm, precise and surprisingly hard on the legs.',
    classes: ['yoga', 'mobility'],
    years: 9,
    certifications: ['RYT-500 Yoga Alliance', 'FRC Mobility Specialist'],
    quote: 'Breathe first. Everything else follows.',
    photo: maya,
    photoAlt: 'Maya Lindqvist, yoga teacher, sitting cross-legged in a white long-sleeve top',
    focus: '50% 30%',
  },
  {
    slug: 'dario',
    name: 'Dario Ferraz',
    role: 'Coach',
    specialization: 'Conditioning & HIIT',
    bio: 'Former firefighter turned coach. Dario runs our early-morning sessions and believes the 06:30 crowd is the best crowd in Lisbon. He is probably right.',
    classes: ['conditioning', 'hiit', 'strength'],
    years: 6,
    certifications: ['Functional training coach, level 2', 'First Aid & CPR instructor'],
    quote: 'Show up. I’ll handle the rest.',
    photo: dario,
    photoAlt: 'Dario Ferraz, conditioning coach, smiling in a white T-shirt',
    focus: '50% 25%',
  },
];

export const getTrainer = (slug: TrainerSlug) => trainers.find((t) => t.slug === slug)!;
