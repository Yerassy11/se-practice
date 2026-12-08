const bookings = [
  { id: "B1", start: 600, end: 660 },
  { id: "B2", start: 840, end: 900 },
];

function minutesFromMidnight(time) {
  if (typeof time !== "string" || time.length !== 5 ||
      !/^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/.test(time)) {
    return null;
  }
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function validateTimes(start, now, durationMinutes) {
  const startMinutes = minutesFromMidnight(start);
  const nowMinutes = minutesFromMidnight(now);
  if (startMinutes === null) return { error: "Enter the start time in HH:MM format (00:00–23:59)." };
  if (nowMinutes === null) return { error: "Enter the current time in HH:MM format (00:00–23:59)." };
  if (!Number.isInteger(durationMinutes) || durationMinutes <= 0) {
    return { error: "Enter a positive whole number of minutes." };
  }
  const endMinutes = startMinutes + durationMinutes;
  if (endMinutes > 1440) return { error: "Choose a session that ends by midnight." };
  return { startMinutes, nowMinutes, endMinutes };
}

function result(reasonCode, message) {
  return { isAvailable: reasonCode === "available", reasonCode, message };
}

export function checkAvailability({ start, now, durationMinutes, roomBlocked }) {
  const times = validateTimes(start, now, durationMinutes);
  if (times.error) return result("invalid_time", times.error);
  const { startMinutes, nowMinutes, endMinutes } = times;
  if (startMinutes <= nowMinutes) {
    return result("past_time", "Choose a start time later than the current time.");
  }
  if (durationMinutes > 120) {
    return result("too_long", "Choose a session of 120 minutes or less.");
  }
  if (roomBlocked) {
    return result("room_blocked", "Room A-101 is blocked.");
  }
  const conflict = bookings.find(booking => startMinutes < booking.end && endMinutes > booking.start);
  if (conflict) {
    return result("overlap", `Your session overlaps booking ${conflict.id}.`);
  }
  return result("available", "Room A-101 is free for the whole session.");
}
