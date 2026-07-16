export type OpeningHoursEntry =
  | { day: string; isoDay: number; closed: false; open: string; close: string }
  | { day: string; isoDay: number; closed: true };

const TIME_ZONE = "Australia/Darwin"; // Alice Springs uses ACST, same as Darwin, no daylight saving

function minutesFromLabel(label: string): number {
  const [h, m] = label.split(":").map(Number);
  return h * 60 + m;
}

export type OpenStatus = {
  isOpen: boolean;
  label: string;
  todayHours: OpeningHoursEntry | undefined;
};

/**
 * Computes a live open/closed status from structured opening hours, using the
 * Alice Springs (Australia/Darwin, ACST) timezone regardless of server locale.
 * Does not account for public holidays (opening hours data cannot express
 * calendar dates) - callers should pair this with the static "closed public
 * holidays" note shown elsewhere on the site.
 */
export function getOpenStatus(hours: OpeningHoursEntry[]): OpenStatus {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-AU", {
    timeZone: TIME_ZONE,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);

  const weekdayShort = parts.find((p) => p.type === "weekday")?.value ?? "";
  const hour = parts.find((p) => p.type === "hour")?.value ?? "00";
  const minute = parts.find((p) => p.type === "minute")?.value ?? "00";
  const nowMinutes = Number(hour) * 60 + Number(minute);

  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };
  const isoDay = weekdayMap[weekdayShort] ?? new Date().getDay();

  const todayHours = hours.find((h) => h.isoDay === isoDay);

  if (!todayHours || todayHours.closed) {
    return { isOpen: false, label: "Closed today", todayHours };
  }

  const openMinutes = minutesFromLabel(todayHours.open);
  const closeMinutes = minutesFromLabel(todayHours.close);
  const isOpen = nowMinutes >= openMinutes && nowMinutes < closeMinutes;

  return {
    isOpen,
    label: isOpen
      ? `Open now · closes ${formatTimeLabel(todayHours.close)}`
      : nowMinutes < openMinutes
        ? `Closed · opens ${formatTimeLabel(todayHours.open)}`
        : "Closed now",
    todayHours,
  };
}

export function formatTimeLabel(label: string): string {
  const [h, m] = label.split(":").map(Number);
  const period = h >= 12 ? "pm" : "am";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour12}${period}` : `${hour12}:${String(m).padStart(2, "0")}${period}`;
}
