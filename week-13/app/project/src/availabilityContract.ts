/** Standalone Week 12 contract; does not replace the Week 10/11 canBook API. */
export type ReasonCode =
  | 'invalid_time'
  | 'past_time'
  | 'too_long'
  | 'room_blocked'
  | 'overlap'
  | 'available';

export type Booking = Readonly<{
  id: string;
  start: string;
  end: string;
}>;

export type AvailabilityInput = Readonly<{
  start: string;
  durationMinutes: number;
  roomBlocked: boolean;
  now: string;
  bookings: readonly Booking[];
}>;

export type AvailabilityResult = Readonly<{
  isAvailable: boolean;
  reasonCode: ReasonCode;
  message: string;
}>;

export const ROOM_LABEL = 'Room A-101';

export const FIXED_BOOKINGS: readonly Booking[] = Object.freeze([
  Object.freeze({ id: 'B1', start: '10:00', end: '11:00' }),
  Object.freeze({ id: 'B2', start: '14:00', end: '15:00' }),
]);

// Strict same-day HH:MM parser, 00:00–23:59.
function toMinutes(value: string): number | null {
  if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)) return null;
  const [hours, minutes] = value.split(':').map(Number);
  return hours * 60 + minutes;
}

function formatMinutes(minutes: number): string {
  const hh = Math.floor(minutes / 60).toString().padStart(2, '0');
  const mm = (minutes % 60).toString().padStart(2, '0');
  return `${hh}:${mm}`;
}

function unavailable(reasonCode: Exclude<ReasonCode, 'available'>, message: string): AvailabilityResult {
  return { isAvailable: false, reasonCode, message };
}

/** Pure, synchronous, deterministic. Does not mutate input or rely on Date. */
export function checkAvailability(input: AvailabilityInput): AvailabilityResult {
  const start = toMinutes(input.start);
  const now = toMinutes(input.now);
  const duration = input.durationMinutes;

  // Rule 1: invalid duration, malformed times, or crossing midnight.
  if (start === null || now === null || !Number.isInteger(duration) ||
      duration <= 0 || start + duration > 24 * 60) {
    return unavailable('invalid_time', 'Enter valid HH:MM times and a positive whole-minute duration that ends by 24:00.');
  }
  const end = start + duration;

  // Rule 2: a start at exactly 'now' is not in the future.
  if (start <= now) {
    return unavailable('past_time', 'Choose a start time later than now.');
  }

  // Rule 3: maximum 120 minutes (120 itself is accepted).
  if (duration > 120) {
    return unavailable('too_long', `You requested ${duration} minutes. The maximum is 120 minutes. Please choose 120 minutes or less.`);
  }

  // Rule 4: blocked rooms are always unavailable.
  if (input.roomBlocked) {
    return unavailable('room_blocked', `${ROOM_LABEL} is blocked.`);
  }

  // Rule 5: strict inequalities permit touching endpoints.
  for (const booking of input.bookings) {
    const bookedStart = toMinutes(booking.start);
    const bookedEnd = booking.end === '24:00' ? 1440 : toMinutes(booking.end);
    if (bookedStart === null || bookedEnd === null || bookedEnd <= bookedStart) {
      return unavailable('invalid_time', 'The fixed booking schedule contains an invalid interval.');
    }
    if (start < bookedEnd && end > bookedStart) {
      return unavailable('overlap', `Overlaps the booking ${booking.start}-${booking.end}.`);
    }
  }

  // Rule 6: available. Neither the request nor the booking array is modified.
  return {
    isAvailable: true,
    reasonCode: 'available',
    message: `${ROOM_LABEL} is available ${input.start}-${formatMinutes(end)}.`,
  };
}
