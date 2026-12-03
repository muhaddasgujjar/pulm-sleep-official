// Shared by the form (client) and the Next.js API route (server). Option lists are from Book.html.

export const DOCTORS = ["No preference", "Dr. Fareeha Hafeez", "Dr. Nasir Malik"] as const;
export const LOCATIONS = ["No preference", "Hamilton, NJ", "Yardley, PA", "Telemedicine (remote)"] as const;
export const APPOINTMENT_TYPES = [
  "Pulmonary consultation",
  "Sleep consultation",
  "Pulmonary function testing",
  "Sleep study (polysomnography)",
  "Home sleep apnea testing",
  "Telemedicine visit",
  "Follow-up visit",
  "Weight-loss therapy for sleep apnea (ask)",
  "Not sure yet",
] as const;
export const MESSAGE_MAX = 1000;

export type AppointmentRequest = {
  name: string;
  email: string;
  phone: string;
  doctor: string;
  type: string;
  location: string;
  preferred_time: string;
  message: string;
  /** honeypot */
  website: string;
};
export type FieldErrors = Partial<Record<keyof AppointmentRequest, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateRequest(v: Partial<AppointmentRequest>): FieldErrors {
  const e: FieldErrors = {};
  const s = (x: unknown) => (typeof x === "string" ? x.trim() : "");
  const name = s(v.name);
  if (name.length < 2) e.name = "Please enter your full name.";
  else if (name.length > 120) e.name = "Name is too long.";
  const email = s(v.email);
  if (!email) e.email = "Please enter your email.";
  else if (!EMAIL_RE.test(email) || email.length > 254) e.email = "Please enter a valid email address.";
  const digits = s(v.phone).replace(/\D/g, "");
  if (!digits) e.phone = "Please enter your phone number.";
  else if (!/^[\d\s()+.\-]+$/.test(s(v.phone)) || digits.length < 10 || digits.length > 15) e.phone = "Please enter a valid phone number.";
  if (!APPOINTMENT_TYPES.includes(s(v.type) as (typeof APPOINTMENT_TYPES)[number])) e.type = "Please choose an appointment type.";
  if (v.doctor && !DOCTORS.includes(s(v.doctor) as (typeof DOCTORS)[number])) e.doctor = "Please choose a doctor from the list.";
  if (v.location && !LOCATIONS.includes(s(v.location) as (typeof LOCATIONS)[number])) e.location = "Please choose a location from the list.";
  if (s(v.preferred_time).length > 40) e.preferred_time = "Preferred time is too long.";
  if (typeof v.message === "string" && v.message.length > MESSAGE_MAX) e.message = `Please keep the message under ${MESSAGE_MAX} characters.`;
  return e;
}
