import type { ImageMetadata } from 'astro';
import boxing from '../assets/photos/class-boxing.jpg';
import strength from '../assets/photos/class-strength.jpg';
import hiit from '../assets/photos/class-hiit.jpg';
import yoga from '../assets/photos/class-yoga.jpg';
import mobility from '../assets/photos/class-mobility.jpg';
import conditioning from '../assets/photos/class-conditioning.jpg';

export type ClassSlug = 'strength' | 'hiit' | 'boxing' | 'yoga' | 'mobility' | 'conditioning';

export interface ClassType {
  slug: ClassSlug;
  name: string;
  /** One line for cards and the schedule */
  tagline: string;
  /** Full description for the Classes page */
  description: string;
  /** 1 (easy) to 5 (all-out) */
  intensity: 1 | 2 | 3 | 4 | 5;
  /** Minutes */
  duration: number;
  level: string;
  /** What a session looks like */
  format: string[];
  whatToBring: string[];
  image: ImageMetadata;
  imageAlt: string;
}

export const classes: ClassType[] = [
  {
    slug: 'boxing',
    name: 'Boxing',
    tagline: 'Pads, bags, footwork',
    description:
      'Real boxing technique without the sparring. You learn stance, footwork and clean combinations, then put them to work on the heavy bags and on pads with a partner. Expect sweat, focus and a very good mood afterwards.',
    intensity: 4,
    duration: 60,
    level: 'All levels — beginners get their own corner',
    format: ['10 min skipping and shadow boxing', '25 min technique and pad work in pairs', '20 min bag rounds', '5 min core finisher'],
    whatToBring: ['Hand wraps (or buy a pair at the desk for €8)', 'Water bottle', 'Trainers with flat soles'],
    image: boxing,
    imageAlt: 'Boxer in black gloves throwing a straight punch against a dark background',
  },
  {
    slug: 'strength',
    name: 'Strength',
    tagline: 'Barbell & kettlebell',
    description:
      'Coached lifting in a small group. Squats, hinges, presses and pulls with barbells and kettlebells, built in four-week blocks so you can see your numbers go up. Your coach sets the weight with you, not for you.',
    intensity: 4,
    duration: 60,
    level: 'All levels — technique first, then load',
    format: ['10 min mobility warm-up', '35 min main lifts in a four-week block', '15 min accessories and carries'],
    whatToBring: ['Flat shoes or bare feet', 'Water bottle', 'A notebook or app to log your lifts'],
    image: strength,
    imageAlt: 'Chalked hand gripping an orange kettlebell with chalk dust in the air',
  },
  {
    slug: 'hiit',
    name: 'HIIT',
    tagline: 'Intervals, ropes, sleds',
    description:
      'Short, hard intervals with battle ropes, bikes, sleds and bodyweight moves. Every exercise has an easier and a harder version, so the whole group works at its own limit. The fastest 45 minutes of your week.',
    intensity: 5,
    duration: 45,
    level: 'Intermediate — or beginners after two weeks with us',
    format: ['8 min dynamic warm-up', '30 min work-to-rest intervals', '7 min cool-down and stretch'],
    whatToBring: ['Cross-training shoes', 'Towel (we have spares)', 'Water bottle'],
    image: hiit,
    imageAlt: 'Three men working battle ropes side by side in a gym',
  },
  {
    slug: 'yoga',
    name: 'Yoga Flow',
    tagline: 'Vinyasa, breath, balance',
    description:
      'A strong, breath-led vinyasa practice that balances out the heavy days. Standing sequences, balances and a long final stretch. Good for stiff hips, busy heads and anyone who lifts or boxes with us.',
    intensity: 2,
    duration: 60,
    level: 'All levels',
    format: ['10 min breath and warm-up', '40 min flowing sequence', '10 min floor work and rest'],
    whatToBring: ['Comfortable clothes you can stretch in', 'Your own mat if you prefer (we have clean ones)'],
    image: yoga,
    imageAlt: 'Group of people in a bright studio holding a yoga pose with arms raised',
  },
  {
    slug: 'mobility',
    name: 'Mobility',
    tagline: 'Joints, range, recovery',
    description:
      'Slow, deliberate work for hips, shoulders and spine. Controlled stretching, joint circles and light loaded positions that help you squat deeper, reach higher and recover faster between hard sessions.',
    intensity: 1,
    duration: 45,
    level: 'All levels — perfect for recovery days',
    format: ['10 min breath and joint prep', '25 min guided mobility flow', '10 min targeted stretching'],
    whatToBring: ['Comfortable clothes', 'Socks for floor work'],
    image: mobility,
    imageAlt: 'Man stretching his hip flexor in a kneeling lunge on a gym floor',
  },
  {
    slug: 'conditioning',
    name: 'Conditioning',
    tagline: 'Sleds, rowers, carries',
    description:
      'Longer, steady efforts that build your engine: sled pushes, rowers, bikes and loaded carries in teams of two or three. Less explosive than HIIT, more about pace and not giving up in the last round.',
    intensity: 4,
    duration: 50,
    level: 'All levels',
    format: ['10 min warm-up', '30 min team circuits', '10 min cool-down'],
    whatToBring: ['Cross-training shoes', 'Water bottle', 'Towel'],
    image: conditioning,
    imageAlt: 'Woman pushing a weighted sled across a gym floor',
  },
];

export const getClass = (slug: ClassSlug) => classes.find((c) => c.slug === slug)!;
