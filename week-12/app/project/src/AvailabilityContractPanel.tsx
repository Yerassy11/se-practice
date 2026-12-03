import { useState } from 'react';
import { checkAvailability, FIXED_BOOKINGS, ROOM_LABEL } from './availabilityContract';
import type { AvailabilityResult } from './availabilityContract';
import './availabilityContract.css';

/** Self-contained panel to mount inside the existing App without removing Week 11. */
export function AvailabilityContractPanel() {
  const [start, setStart] = useState('11:30');
  const [durationMinutes, setDurationMinutes] = useState('60');
  const [roomBlocked, setRoomBlocked] = useState(false);
  const [now, setNow] = useState('09:00');
  const [result, setResult] = useState<AvailabilityResult | null>(null);

  const resetResult = () => setResult(null);
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResult(checkAvailability({
      start,
      // Empty strings should not silently become 0.
      durationMinutes: durationMinutes.trim() === '' ? NaN : Number(durationMinutes),
      roomBlocked,
      now,
      bookings: FIXED_BOOKINGS,
    }));
  };
  const isInvalid = result && ['invalid_time', 'past_time', 'too_long'].includes(result.reasonCode);

  return (
    <section className="availability-contract" aria-label="Room A-101 availability contract">
      <h2>{ROOM_LABEL} — Availability Check</h2>
      <p>Fictional data · read-only check · no reservation is created</p>
      <div className="fixed-bookings" aria-label="Existing bookings">
        <strong>Existing bookings (unchanged):</strong>
        <ul>{FIXED_BOOKINGS.map((booking) => (
          <li key={booking.id}>{booking.id}: {booking.start}–{booking.end}</li>
        ))}</ul>
      </div>
      <form onSubmit={submit} noValidate>
        <label htmlFor="contract-now">Current time (now)</label>
        <input id="contract-now" aria-label="Current time" type="time" value={now}
          onChange={(event) => { setNow(event.target.value); resetResult(); }} />
        <label htmlFor="contract-start">Start time (start)</label>
        <input id="contract-start" aria-label="Start time" type="time" value={start}
          onChange={(event) => { setStart(event.target.value); resetResult(); }} />
        <label htmlFor="contract-duration">Duration in minutes (durationMinutes)</label>
        <input id="contract-duration" aria-label="Duration in minutes" type="number" step="any"
          value={durationMinutes}
          onChange={(event) => { setDurationMinutes(event.target.value); resetResult(); }} />
        <label className="contract-checkbox" htmlFor="contract-blocked">
          <input id="contract-blocked" type="checkbox" checked={roomBlocked}
            onChange={(event) => { setRoomBlocked(event.target.checked); resetResult(); }} />
          Room blocked (roomBlocked)
        </label>
        <button type="submit">Check availability</button>
      </form>
      {result && (
        <div className="contract-decision" role="status" aria-live="polite" data-reason-code={result.reasonCode}>
          <strong>{result.isAvailable ? 'Available' : isInvalid ? 'Check your input' : 'Unavailable'}</strong>
          <p>{result.message}</p>
          <small>reasonCode: {result.reasonCode}</small>
        </div>
      )}
    </section>
  );
}
