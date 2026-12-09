import { describe, expect, it } from 'vitest';
import { checkAvailability, FIXED_BOOKINGS } from './availabilityContract';
import type { AvailabilityInput } from './availabilityContract';

const base = (): AvailabilityInput => ({
  start: '11:30', durationMinutes: 60, roomBlocked: false,
  now: '09:00', bookings: FIXED_BOOKINGS,
});

describe('Smart Campus fixed contract T1–T8', () => {
  it('T1 free interval', () => {
    expect(checkAvailability(base())).toMatchObject({ isAvailable: true, reasonCode: 'available' });
  });
  it('T2 overlap with B1', () => {
    expect(checkAvailability({ ...base(), start: '10:30' })).toMatchObject({ isAvailable: false, reasonCode: 'overlap' });
  });
  it('T3 blocked room', () => {
    expect(checkAvailability({ ...base(), roomBlocked: true })).toMatchObject({ isAvailable: false, reasonCode: 'room_blocked' });
  });
  it('T4 zero duration', () => {
    expect(checkAvailability({ ...base(), durationMinutes: 0 })).toMatchObject({ isAvailable: false, reasonCode: 'invalid_time' });
  });
  it('T5 121 minutes', () => {
    expect(checkAvailability({ ...base(), durationMinutes: 121 })).toMatchObject({ isAvailable: false, reasonCode: 'too_long' });
  });
  it('T6 past start', () => {
    expect(checkAvailability({ ...base(), start: '08:00', durationMinutes: 30 })).toMatchObject({ isAvailable: false, reasonCode: 'past_time' });
  });
  it('T7 adjacent endpoint to B2', () => {
    expect(checkAvailability({ ...base(), start: '13:00' })).toMatchObject({ isAvailable: true, reasonCode: 'available' });
  });
  it('T8 booking data unchanged after T1–T7', () => {
    const snapshot = JSON.stringify(FIXED_BOOKINGS);
    const cases = [base(), { ...base(), start: '10:30' }, { ...base(), roomBlocked: true },
      { ...base(), durationMinutes: 0 }, { ...base(), durationMinutes: 121 },
      { ...base(), start: '08:00', durationMinutes: 30 }, { ...base(), start: '13:00' }];
    for (const testCase of cases) checkAvailability(testCase);
    expect(JSON.stringify(FIXED_BOOKINGS)).toBe(snapshot);
    expect(FIXED_BOOKINGS).toEqual([
      { id: 'B1', start: '10:00', end: '11:00' },
      { id: 'B2', start: '14:00', end: '15:00' },
    ]);
  });
});

describe('contract boundary and priority regression tests', () => {
  it('C3 explains the limit, requested duration and corrective action for 121 minutes', () => {
    const result = checkAvailability({ ...base(), durationMinutes: 121 });
    expect(result.reasonCode).toBe('too_long');
    expect(result.isAvailable).toBe(false);
    expect(result.message).toContain('120');
    expect(result.message).toContain('121');
    expect(result.message).toContain('Please choose 120 minutes or less.');
  });
  it('C2 keeps a 120-minute session at 11:30 available', () => {
    const result = checkAvailability({ ...base(), durationMinutes: 120 });
    expect(result.reasonCode).toBe('available');
    expect(result.isAvailable).toBe(true);
  });
  it('accepts 120 minutes', () => {
    expect(checkAvailability({ ...base(), start: '11:00', durationMinutes: 120 }).reasonCode).toBe('available');
  });
  it('rejects fractional and negative durations first', () => {
    expect(checkAvailability({ ...base(), durationMinutes: 1.5 }).reasonCode).toBe('invalid_time');
    expect(checkAvailability({ ...base(), durationMinutes: -1 }).reasonCode).toBe('invalid_time');
  });
  it('rejects end later than 24:00 before overlength', () => {
    expect(checkAvailability({ ...base(), start: '23:00', durationMinutes: 121 }).reasonCode).toBe('invalid_time');
  });
  it('permits end at exactly 24:00', () => {
    expect(checkAvailability({ ...base(), start: '23:00' }).reasonCode).toBe('available');
  });
  it('rejects start equal to now', () => {
    expect(checkAvailability({ ...base(), start: '09:00' }).reasonCode).toBe('past_time');
  });
  it('blocked outranks overlap', () => {
    expect(checkAvailability({ ...base(), start: '10:30', roomBlocked: true }).reasonCode).toBe('room_blocked');
  });
  it('past time outranks blocked room', () => {
    expect(checkAvailability({ ...base(), start: '08:00', roomBlocked: true }).reasonCode).toBe('past_time');
  });
  it('touching the end of B1 is allowed', () => {
    expect(checkAvailability({ ...base(), start: '11:00' }).reasonCode).toBe('available');
  });
  it('malformed HH:MM gives understandable feedback', () => {
    const result = checkAvailability({ ...base(), now: 'invalid' });
    expect(result.reasonCode).toBe('invalid_time');
    expect(result.message.length).toBeGreaterThan(15);
  });
  it('duration 121 outranks blocked room', () => {
    expect(checkAvailability({ ...base(), durationMinutes: 121, roomBlocked: true }).reasonCode).toBe('too_long');
  });
});
