import "server-only";
import { DENOMINATIONS, EDUCATION, HEIGHTS, LANGUAGES, STATES, getAge } from "../options";
import type { Details, Gender } from "../types";
import { UserError } from "./errors";

/* The browser checks forms too, but anyone can send a request without it. */

const clean = (value: unknown) => (typeof value === "string" ? value.replace(/\p{Cc}+/gu, " ").trim() : "");
const cleanLines = (value: unknown) => (typeof value === "string" ? value.replace(/\r\n?/g, "\n").replace(/[^\P{Cc}\n]/gu, "").trim() : "");

const within = (value: string, label: string, max: number) => {
  if (value.length > max) throw new UserError(`Please shorten ${label} to ${max} characters.`);
  return value;
};

/** Longer text that keeps its line breaks. */
export const paragraph = (value: unknown, label: string, max: number) => within(cleanLines(value), label, max);

export function fields(form: FormData) {
  const get = (name: string) => clean(form.get(name));
  return {
    text(name: string, label: string, max: number) {
      const value = get(name);
      if (!value) throw new UserError(`Please enter ${label}.`);
      return within(value, label, max);
    },
    optional: (name: string, label: string, max: number) => within(get(name), label, max),
    paragraph: (name: string, label: string, max: number) => paragraph(form.get(name), label, max),
    choice<T extends string>(name: string, label: string, options: readonly T[]): T {
      const value = options.find((option) => option === get(name));
      if (!value) throw new UserError(`Please choose ${label}.`);
      return value;
    },
    email() {
      const value = get("email").toLowerCase();
      if (value.length > 190 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) throw new UserError("Please enter a valid email address.");
      return value;
    },
    phone() {
      const value = get("phone");
      const digits = value.replace(/\D/g, "").length;
      if (!/^\+?[\d\s().-]+$/.test(value) || digits < 7 || digits > 15) throw new UserError("Please enter a valid mobile number.");
      return within(value, "your mobile number", 30);
    },
    newPassword() {
      const value = form.get("password");
      if (typeof value !== "string" || value.length < 8) throw new UserError("Please choose a password with at least 8 characters.");
      if (value.length > 200) throw new UserError("Please choose a shorter password.");
      if (value !== form.get("repeat")) throw new UserError("The passwords do not match.");
      return value;
    },
  };
}

const GENDERS: Gender[] = ["woman", "man"];

/** A parent fills in the basics. The person themself can also add the optional parts. */
export function readDetails(form: FormData, own: boolean): Omit<Details, "employer" | "family" | "interests"> & Partial<Details> {
  const f = fields(form);
  const dob = f.text("dob", "the date of birth", 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dob) || Number.isNaN(Date.parse(dob))) throw new UserError("Please enter a valid date of birth.");
  const age = getAge(dob);
  if (age < 18) throw new UserError("Matrimony is only for people who are 18 or older.");
  if (age > 100) throw new UserError("Please check the date of birth.");
  const heightCm = Number(f.text("heightCm", "a height", 3));
  if (!HEIGHTS.includes(heightCm)) throw new UserError("Please choose a height.");
  return {
    firstName: f.text("firstName", "the first name", 60),
    lastName: f.text("lastName", "the last name", 60),
    gender: f.choice("gender", own ? "woman or man" : "son or daughter", GENDERS),
    dob,
    heightCm,
    denomination: f.choice("denomination", "a denomination", DENOMINATIONS),
    church: f.text("church", "the home church", 120),
    city: f.text("city", "the city or town", 80),
    state: f.choice("state", "a state", STATES),
    motherTongue: f.choice("motherTongue", "a mother tongue", LANGUAGES),
    education: f.choice("education", "the highest education", EDUCATION),
    profession: f.text("profession", "the profession", 100),
    about: f.paragraph("about", "the introduction", 600),
    ...(own && {
      employer: f.optional("employer", "the workplace", 120),
      family: f.paragraph("family", "the text about your family", 400),
      interests: f.optional("interests", "the interests", 200),
    }),
  };
}
