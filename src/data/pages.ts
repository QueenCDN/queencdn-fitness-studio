/**
 * Page texts: headlines, intros and small copy blocks.
 * Lists (classes, trainers, plans, schedule, reviews) live in their own data files.
 */
import { sessions } from './schedule';

export const home = {
  hero: {
    eyebrow: 'Boutique studio · Bairro Alto, Lisbon',
    titleTop: 'Train hard.',
    titleBottom: 'Train',
    titleAccent: 'together.',
    lead: 'Small groups of 12, coaches who know your name, and a full week of strength, HIIT, boxing and yoga. Your first class is on us.',
    primary: 'Book a free class',
    secondary: 'See the schedule',
    stats: [
      { value: '12', label: 'people max per class' },
      { value: String(sessions.length), label: 'classes every week' },
      { value: '06:30', label: 'first class, Mon–Fri' },
    ],
  },
  ticker: ['Strength', 'HIIT', 'Boxing', 'Yoga Flow', 'Mobility', 'Conditioning'],
  classes: {
    eyebrow: 'Classes',
    title: 'Six ways to sweat',
    intro: 'Every class is 45–60 minutes, capped at 12 people and coached, not just counted. Pick your level by the bars.',
    link: 'All classes',
  },
  schedule: {
    eyebrow: 'This week',
    title: 'The board',
    intro: 'Mornings from 06:30, lunch classes at 12:15 and evenings until 21:15. Book a spot in two taps.',
    link: 'Full schedule',
  },
  trainers: {
    eyebrow: 'Coaches',
    title: 'Five coaches. Zero shouting.',
    intro: 'Experienced, certified and obsessed with good form. They learn your name in the first class and your weak side by the third.',
    link: 'Meet the coaches',
  },
  memberships: {
    eyebrow: 'Memberships',
    title: 'Pay for how you train',
    intro: 'No joining fee, no annual contract. Start with one class or go all in.',
    link: 'Compare plans',
  },
  reviews: {
    eyebrow: 'Members',
    title: 'Results with names',
    intro: 'Real routines, real numbers. A few of the people you will meet on the floor.',
  },
  cta: {
    eyebrow: 'No card needed',
    titleTop: 'First class',
    titleAccent: 'is free.',
    text: 'Pick a class, bring water and trainers. We handle the rest — gloves, mats and a coach who will show you around.',
    button: 'Claim your free class',
  },
};

export const schedulePage = {
  eyebrow: 'Timetable',
  title: 'Weekly schedule',
  intro: 'Two rooms, seven days, every class capped at 12. Filter by class or coach, then tap “Sign up” to hold your spot.',
  filters: { classLabel: 'Class', trainerLabel: 'Coach', all: 'All' },
  empty: 'No classes match these filters this day. Try another day or clear the filters.',
  note: 'Sign up closes 1 hour before class. Cancel up to 6 hours before to keep your credit.',
  signup: {
    title: 'Hold your spot',
    text: 'Leave your name and phone. We confirm by WhatsApp within the hour.',
    submit: 'Sign up for this class',
  },
};

export const classesPage = {
  eyebrow: 'Classes',
  title: 'Six classes, one studio',
  intro: 'From all-out intervals to slow mobility work. Mix them across the week — most members do two hard sessions and one recovery class.',
  labels: { intensity: 'Intensity', duration: 'Duration', level: 'Level', format: 'How it runs', bring: 'What to bring', coaches: 'Coaches' },
  cta: 'See when it runs',
};

export const trainersPage = {
  eyebrow: 'Coaches',
  title: 'The people on the floor',
  intro: 'Five coaches with very different backgrounds — a boxer, a sprinter, a powerlifter, a yoga teacher and a firefighter. Same standard: you leave every class better than you came in.',
  labels: { years: 'years coaching', classes: 'Leads', certs: 'Certified' },
};

export const membershipsPage = {
  eyebrow: 'Memberships',
  title: 'Simple plans. No small print.',
  intro: 'Three ways to train with us, all prices in euros and VAT included. Your first class is free on every plan.',
  termsTitle: 'Good to know',
};

export const freeClassPage = {
  eyebrow: 'Free first class',
  title: 'Your first class is on us',
  intro: 'Tell us what you want to try and when you are free. A coach replies on WhatsApp within a few hours to pick a time.',
  steps: [
    { icon: 'send', title: 'Send the form', text: 'Takes 30 seconds. No card, no commitment.' },
    { icon: 'message-circle', title: 'We message you', text: 'A coach confirms the class and time on WhatsApp.' },
    { icon: 'dumbbell', title: 'Come and train', text: 'Arrive 10 minutes early. We have towels, gloves and mats.' },
  ],
  form: {
    name: 'Your name',
    phone: 'Phone (WhatsApp)',
    classType: 'Class you want to try',
    day: 'Preferred day',
    submit: 'Book my free class',
    privacy: 'We only use your number to arrange the class. No spam, no sales calls.',
  },
  success: {
    title: 'You’re in.',
    text: 'Thanks! A coach will message you on WhatsApp within a few hours to confirm your free class.',
    back: 'Back to the schedule',
  },
};

export const contactsPage = {
  eyebrow: 'Contacts',
  title: 'Find the studio',
  intro: 'Up the hill in Bairro Alto, five minutes from the Glória funicular. Look for the orange door.',
  directions: [
    { icon: 'train-front', title: 'Metro', text: 'Baixa-Chiado (green and blue lines), then 7 minutes uphill.' },
    { icon: 'tram-front', title: 'Tram & funicular', text: 'Glória funicular from Restauradores, 5 minutes on foot from the top.' },
    { icon: 'bike', title: 'Bike', text: 'Bike racks inside the entrance. Showers on site.' },
  ],
  messengers: 'Message us',
  hoursTitle: 'Opening hours',
  hours: [
    { days: 'Monday – Friday', time: '06:30 – 21:30' },
    { days: 'Saturday', time: '08:00 – 14:00' },
    { days: 'Sunday', time: '09:00 – 12:00' },
  ],
  mapLabel: 'Map showing Pulse Studio on Rua da Rosa, Bairro Alto, Lisbon',
};

export const notFoundPage = {
  title: 'Missed the rep',
  text: 'This page does not exist — or it moved to a different time slot. Let’s get you back on the floor.',
  home: 'Back to home',
  schedule: 'See the schedule',
};

export const thanksPage = {
  title: 'Spot saved',
  text: 'Thanks! We got your request and will confirm on WhatsApp within the hour.',
  back: 'Back to the schedule',
};

export const footer = {
  tagline: 'Boutique small-group training in Bairro Alto, Lisbon. Strength, HIIT, boxing and yoga for people who want results and good company.',
  disclaimer: 'Pulse Studio is a fictional brand — a portfolio project by queencdn. Photos: Unsplash.',
};
