export type InteractiveAgeGroup = "kids" | "youth";
export type ChallengeAgeScope = "kids" | "youth" | "all";
export type ChallengeType = "quiz" | "location" | "pedometer" | "photo";

export function computeAgeFromDob(dob: string | Date): number {
  const date = typeof dob === "string" ? new Date(dob) : dob;
  if (Number.isNaN(date.getTime())) return 16;
  const now = new Date();
  let age = now.getFullYear() - date.getFullYear();
  const m = now.getMonth() - date.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < date.getDate())) {
    age--;
  }
  return age;
}

/**
 * Kids: under 13 years old. Youth: 13 years and older.
 */
export function resolveAgeGroup(dob: string | Date): InteractiveAgeGroup {
  return computeAgeFromDob(dob) < 13 ? "kids" : "youth";
}

export function ageGroupLabel(group: ChallengeAgeScope | string): string {
  if (group === "kids") return "Kids";
  if (group === "youth") return "Youth";
  return "Kids & Youth";
}

export function challengeTypeLabel(type: ChallengeType | string): string {
  switch (type) {
    case "quiz":
      return "Quiz";
    case "location":
      return "Location";
    case "pedometer":
      return "Step Counter";
    case "photo":
      return "Photo";
    default:
      return "Challenge";
  }
}

export function haversineDistanceMeters(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}
