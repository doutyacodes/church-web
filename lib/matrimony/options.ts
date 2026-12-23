export const DENOMINATIONS = [
  "Syro-Malabar Catholic", "Latin Catholic", "Syro-Malankara Catholic", "Orthodox",
  "Jacobite", "Mar Thoma", "CSI", "CNI", "Pentecostal", "Baptist", "Evangelical", "Other",
];

export const STATES = [
  "Kerala", "Karnataka", "Tamil Nadu", "Telangana", "Maharashtra", "Goa", "Delhi", "Outside India",
];

export const LANGUAGES = [
  "Malayalam", "Tamil", "Kannada", "Telugu", "Konkani", "Hindi", "English", "Other",
];

export const EDUCATION = [
  "Diploma", "Bachelor’s degree", "Master’s degree", "Medical degree", "Doctorate", "Other",
];

export const HEIGHTS = Array.from({ length: 41 }, (_, i) => 145 + i);

export function formatHeight(cm: number) {
  const inches = Math.round(cm / 2.54);
  return `${Math.floor(inches / 12)}′${inches % 12}″ (${cm} cm)`;
}

/** Same age calculation as Qoupled. */
export function getAge(dob: string) {
  const birth = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const month = today.getMonth() - birth.getMonth();
  if (month < 0 || (month === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}

/** Latest birth date that makes someone 18 today, for date inputs. */
export function adultDobLimit() {
  const d = new Date();
  d.setFullYear(d.getFullYear() - 18);
  return d.toISOString().slice(0, 10);
}

export const formatPlace = ({ city, state }: { city: string; state: string }) =>
  city === state ? city : [city, state].filter(Boolean).join(", ");
