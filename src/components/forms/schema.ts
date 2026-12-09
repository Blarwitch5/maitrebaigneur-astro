import { z } from 'zod';
import type { FormLabels } from './FormText.tsx';
import { fmt } from './FormText.tsx';

type Errors = FormLabels['errors'];

const LETTER = /[a-zA-ZÀ-ÿŒœ]/;
const PERSON = /^[a-zA-ZÀ-ÿŒœ'’\- ]+$/;
const CHILDREN = /^[a-zA-ZÀ-ÿŒœ'’\- ,]+$/;

function withLetters(value: string) {
  return LETTER.test(value);
}

const ADDRESS = /^[a-zA-ZÀ-ÿŒœ0-9,'’.\-/° ]+$/;

export function todayIsoDate(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

const emptySwimmer = { name: '', dob: '', level: '' };
const MAX_SWIMMERS = 3;

/** Schémas des formulaires, avec les messages d'erreur dans la langue de la page. */
export function makeSchemas(m: Errors) {
  function personName(max: number, label = m.nameLabel) {
    return z
      .string()
      .trim()
      .min(2, fmt(m.personMin, { label }))
      .max(max, fmt(m.personMax, { label, max }))
      .regex(PERSON, fmt(m.personChars, { label }))
      .refine(withLetters, fmt(m.personMin, { label }));
  }

  const childrenFirstNames = z
    .string()
    .trim()
    .min(2, m.childMin)
    .max(80, m.childMax)
    .regex(CHILDREN, m.childChars)
    .refine(withLetters, m.childMin);

  const emailSchema = z.string().trim().email({ message: m.email }).max(100, m.emailMax);

  const phoneSchema = z
    .string()
    .trim()
    .transform((value) => value.replace(/[\s.\-()]/g, ''))
    .pipe(
      z
        .string()
        .regex(/^\+?[0-9]+$/, m.phoneChars)
        .refine((value) => {
          const digits = value.startsWith('+') ? value.slice(1) : value;
          return digits.length >= 10 && digits.length <= 15;
        }, m.phoneLength)
    );

  function messageSchema(min: number) {
    return z.string().trim().min(min, fmt(m.messageMin, { min })).max(2000, m.messageMax);
  }

  const rgpdSchema = z.boolean().refine((value) => value === true, { message: m.rgpd });
  const honeypotSchema = z.string();

  const addressSchema = z
    .string()
    .trim()
    .min(4, m.addressMin)
    .max(100, m.addressMax)
    .regex(ADDRESS, m.addressChars);

  const zipCodeSchema = z
    .string()
    .trim()
    .regex(/^\d{5}$/, m.zipFormat)
    .refine((value) => ['13', '83', '84'].some((dept) => value.startsWith(dept)), {
      message: m.zipDept,
    });

  const citySchema = z
    .string()
    .trim()
    .min(2, m.cityMin)
    .max(35, m.cityMax)
    .regex(PERSON, m.cityChars)
    .refine(withLetters, m.cityMin);

  const birthDateSchema = z
    .string()
    .trim()
    .refine((value) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
      const [year, month, day] = value.split('-').map(Number);
      const date = new Date(year, month - 1, day);
      const real =
        date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
      return real && value <= todayIsoDate();
    }, m.dob);

  const contact = z.object({
    name: personName(30),
    firstName: personName(30, m.firstNameLabel),
    email: emailSchema,
    tel: phoneSchema,
    message: messageSchema(5),
    rgpd: rgpdSchema,
    honeypot: honeypotSchema,
  });

  const aquaversary = contact;

  const surveillance = z.object({
    name: personName(30),
    firstName: personName(30, m.firstNameLabel),
    email: emailSchema,
    tel: phoneSchema,
    info: messageSchema(10),
    rgpd: rgpdSchema,
    honeypot: honeypotSchema,
  });

  function swimming(levelSlugs: readonly string[]) {
    const swimmerSchema = z.object({
      name: personName(50),
      dob: birthDateSchema,
      level: z
        .string()
        .refine((value) => value !== '', { message: m.levelRequired })
        .refine((value) => levelSlugs.includes(value), { message: m.levelInvalid }),
    });

    // Le nombre de baigneurs n'est plus saisi : il découle des fiches affichées.
    return z.object({
      name: personName(30),
      firstName: childrenFirstNames,
      email: emailSchema,
      tel: phoneSchema,
      address: addressSchema,
      zipCode: zipCodeSchema,
      city: citySchema,
      dispo: messageSchema(10),
      swimmers: z
        .array(swimmerSchema)
        .min(1, m.swimmersMin)
        .max(MAX_SWIMMERS, fmt(m.swimmersMax, { max: MAX_SWIMMERS })),
      rgpd: rgpdSchema,
      honeypot: honeypotSchema,
    });
  }

  return { contact, aquaversary, surveillance, swimming };
}

export type Schemas = ReturnType<typeof makeSchemas>;

export { emptySwimmer, MAX_SWIMMERS };
