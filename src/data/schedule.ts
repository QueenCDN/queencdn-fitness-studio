import data from './schedule.json';
import type { ClassSlug } from './classes';
import type { TrainerSlug } from './trainers';

export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
export type RoomKey = 'floor' | 'studio';

export interface Session {
  id: string;
  day: DayKey;
  start: string;
  end: string;
  class: ClassSlug;
  trainer: TrainerSlug;
  room: RoomKey;
  capacity: number;
  booked: number;
}

export const days: { key: DayKey; short: string; long: string }[] = [
  { key: 'mon', short: 'Mon', long: 'Monday' },
  { key: 'tue', short: 'Tue', long: 'Tuesday' },
  { key: 'wed', short: 'Wed', long: 'Wednesday' },
  { key: 'thu', short: 'Thu', long: 'Thursday' },
  { key: 'fri', short: 'Fri', long: 'Friday' },
  { key: 'sat', short: 'Sat', long: 'Saturday' },
  { key: 'sun', short: 'Sun', long: 'Sunday' },
];

export const rooms = data.rooms as Record<RoomKey, string>;
export const sessions = data.sessions as Session[];

export const sessionsByDay = (day: DayKey) =>
  sessions.filter((s) => s.day === day).sort((a, b) => a.start.localeCompare(b.start));

export const spotsLeft = (s: Session) => Math.max(0, s.capacity - s.booked);

/** Short status for cards: "4 spots left", "Full · waitlist" */
export const spotsLabel = (s: Session) => {
  const left = spotsLeft(s);
  if (left === 0) return 'Full · waitlist';
  if (left <= 3) return `${left} spot${left === 1 ? '' : 's'} left`;
  return `${left} of ${s.capacity} open`;
};
