// Uses the visitor's local clock; no location permission is necessary.
export function modeAtHour(hour) {
  return hour >= 7 && hour < 19 ? "day" : "night";
}
