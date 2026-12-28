export const PRAYERS = ["fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"] as const;
export type Prayer = (typeof PRAYERS)[number];

// Kuwait City, with the angles used in Kuwait. Kuwait has no daylight saving.
export const KUWAIT_ZONE = "Asia/Kuwait";
const LATITUDE = 29.3759;
const LONGITUDE = 47.9774;
const UTC_OFFSET = 3;
const FAJR_ANGLE = 18;
const ISHA_ANGLE = 17.5;
const HORIZON_ANGLE = 0.833;

const MINUTE = 60_000;
const DAY = 86_400_000;
const rad = (deg: number) => (deg * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

/** The sun's declination and the equation of time (in hours) at a moment. */
function sunAt(ms: number) {
  const days = ms / DAY - 10957.5; // since noon UTC on 1 January 2000
  const anomaly = rad(357.529 + 0.98560028 * days);
  const mean = 280.459 + 0.98564736 * days;
  const longitude = rad(mean + 1.915 * Math.sin(anomaly) + 0.02 * Math.sin(2 * anomaly));
  const tilt = rad(23.439 - 0.00000036 * days);
  const ascension = deg(Math.atan2(Math.cos(tilt) * Math.sin(longitude), Math.cos(longitude))) / 15;
  const gap = (((mean / 15 - ascension) % 24) + 24) % 24;
  return { declination: Math.asin(Math.sin(tilt) * Math.sin(longitude)), equation: gap > 12 ? gap - 24 : gap };
}

/** The calendar day in Kuwait, as YYYY-MM-DD. */
export const kuwaitDay = (now: number) => new Date(now + UTC_OFFSET * 60 * MINUTE).toISOString().slice(0, 10);

/** Prayer times on the Kuwait calendar day that contains `now`, to the minute. */
export function prayerTimes(now: number): Record<Prayer, number> {
  const offset = UTC_OFFSET * 60 * MINUTE;
  const midnight = Math.floor((now + offset) / DAY) * DAY - offset;

  // `angle` is the sun's height; `side` is -1 before noon, 1 after it, 0 at noon.
  const solve = (guess: number, side: -1 | 0 | 1, angle: (declination: number) => number) => {
    let hour = guess;
    for (let i = 0; i < 3; i++) {
      const { declination, equation } = sunAt(midnight + hour * 60 * MINUTE);
      const cos = (Math.sin(angle(declination)) - Math.sin(rad(LATITUDE)) * Math.sin(declination)) /
        (Math.cos(rad(LATITUDE)) * Math.cos(declination));
      const noon = 12 + UTC_OFFSET - LONGITUDE / 15 - equation;
      hour = noon + (side * deg(Math.acos(Math.min(1, Math.max(-1, cos))))) / 15;
    }
    return Math.round((midnight + hour * 60 * MINUTE) / MINUTE) * MINUTE;
  };
  const below = (degrees: number) => () => rad(-degrees);

  return {
    fajr: solve(5, -1, below(FAJR_ANGLE)),
    sunrise: solve(6, -1, below(HORIZON_ANGLE)),
    dhuhr: solve(12, 0, below(0)),
    // Asr starts when a shadow is as long as the object plus its noon shadow.
    asr: solve(15, 1, (declination) => Math.atan(1 / (1 + Math.tan(Math.abs(rad(LATITUDE) - declination))))),
    maghrib: solve(18, 1, below(HORIZON_ANGLE)),
    isha: solve(19, 1, below(ISHA_ANGLE)),
  };
}

/** The next prayer; after Isha that is tomorrow's Fajr. Sunrise is not a prayer. */
export function nextPrayer(now: number): { prayer: Prayer; at: number } {
  const times = prayerTimes(now);
  const prayer = PRAYERS.find((p) => p !== "sunrise" && times[p] > now);
  return prayer ? { prayer, at: times[prayer] } : { prayer: "fajr", at: prayerTimes(now + DAY).fajr };
}
