import { z } from 'zod';

const LETTER = /[a-zA-ZÀ-ÿŒœ]/;
const PERSON = /^[a-zA-ZÀ-ÿŒœ'’\- ]+$/;
const CHILDREN = /^[a-zA-ZÀ-ÿŒœ'’\- ,]+$/;

function withLetters(value: string) {
  return LETTER.test(value);
}

export function personName(max: number, label = 'Le nom') {
  return z
    .string()
    .trim()
    .min(2, `${label} doit contenir minimum 2 lettres.`)
    .max(max, `${label} ne doit pas dépasser ${max} caractères.`)
    .regex(PERSON, `${label} ne peut contenir que des lettres, des espaces, des apostrophes ou des tirets.`)
    .refine(withLetters, `${label} doit contenir minimum 2 lettres.`);
}

export const childrenFirstNames = z
  .string()
  .trim()
  .min(2, 'Le prénom doit contenir minimum 2 lettres.')
  .max(80, 'Le texte ne doit pas dépasser 80 caractères.')
  .regex(
    CHILDREN,
    'Les prénoms ne doivent contenir que des lettres, des espaces, des virgules, des apostrophes ou des tirets.'
  )
  .refine(withLetters, 'Le prénom doit contenir minimum 2 lettres.');

export const emailSchema = z
  .string()
  .trim()
  .email({ message: 'Email invalide. Veuillez entrer une adresse mail valide' })
  .max(100, 'L\u2019adresse mail ne doit pas dépasser 100 caractères.');

export const phoneSchema = z
  .string()
  .trim()
  .transform((value) => value.replace(/[\s.\-()]/g, ''))
  .pipe(
    z
      .string()
      .regex(/^\+?[0-9]+$/, 'Le numéro ne doit contenir que des chiffres, des espaces, ou un + initial.')
      .refine((value) => {
        const digits = value.startsWith('+') ? value.slice(1) : value;
        return digits.length >= 10 && digits.length <= 15;
      }, 'Le numéro doit contenir entre 10 et 15 chiffres.')
  );

export function messageSchema(min: number) {
  return z
    .string()
    .trim()
    .min(min, `Le texte doit contenir un minimum de ${min} caractères.`)
    .max(2000, 'Le texte ne doit pas dépasser 2000 caractères.');
}

export const rgpdSchema = z.boolean().refine((value) => value === true, {
  message: 'Cochez cette case pour que Maître Baigneur puisse vous recontacter.',
});

export const honeypotSchema = z.string();

export const contactSchema = z.object({
  name: personName(30),
  firstName: personName(30, 'Le prénom'),
  email: emailSchema,
  tel: phoneSchema,
  message: messageSchema(5),
  rgpd: rgpdSchema,
  honeypot: honeypotSchema,
});

export function todayIsoDate(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

export const aquaversarySchema = z.object({
  name: personName(30),
  firstName: personName(30, 'Le prénom'),
  email: emailSchema,
  tel: phoneSchema,
  message: messageSchema(5),
  rgpd: rgpdSchema,
  honeypot: honeypotSchema,
});

export const surveillanceSchema = z.object({
  name: personName(30),
  firstName: personName(30, 'Le prénom'),
  email: emailSchema,
  tel: phoneSchema,
  info: messageSchema(10),
  rgpd: rgpdSchema,
  honeypot: honeypotSchema,
});

const ADDRESS = /^[a-zA-ZÀ-ÿŒœ0-9,'’.\-/° ]+$/;

export const addressSchema = z
  .string()
  .trim()
  .min(4, "L'adresse doit contenir un minimum de 4 caractères.")
  .max(100, "L'adresse ne peut pas excéder 100 caractères")
  .regex(ADDRESS, "L'adresse ne peut contenir que des lettres, chiffres, apostrophes, points, barres et tirets.");

export const zipCodeSchema = z
  .string()
  .trim()
  .regex(/^\d{5}$/, 'Le code postal doit contenir 5 chiffres.')
  .refine((value) => value.startsWith('13') || value.startsWith('84'), {
    message: 'Seules les adresses des départements 13 et 84 sont acceptées.',
  });

export const citySchema = z
  .string()
  .trim()
  .min(2, 'Le nom de la ville doit contenir un minimum de 2 caractères.')
  .max(35, 'Le nom de la ville ne doit pas excéder 35 caractères')
  .regex(PERSON, 'Le nom de la ville ne peut contenir que des lettres, des apostrophes, des tirets et des espaces.')
  .refine(withLetters, 'Le nom de la ville doit contenir un minimum de 2 caractères.');

export const birthDateSchema = z.string().trim().refine((value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const real =
    date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  return real && value <= todayIsoDate();
}, 'Indiquez une date de naissance aujourd’hui ou dans le passé.');

const emptySwimmer = { name: '', dob: '', level: '' };

export function swimmingSchema(levelSlugs: readonly string[]) {
  const swimmerSchema = z.object({
    name: personName(50),
    dob: birthDateSchema,
    level: z
      .string()
      .refine((value) => value !== '', { message: 'Veuillez sélectionner un niveau.' })
      .refine((value) => levelSlugs.includes(value), { message: 'Niveau invalide.' }),
  });

  return z
    .object({
      name: personName(30),
      firstName: childrenFirstNames,
      email: emailSchema,
      tel: phoneSchema,
      address: addressSchema,
      zipCode: zipCodeSchema,
      city: citySchema,
      dispo: messageSchema(10),
      numSwimmers: z.enum(['1', '2', '3']),
      swimmers: z.array(swimmerSchema).min(1).max(3),
      rgpd: rgpdSchema,
      honeypot: honeypotSchema,
    })
    .superRefine((data, ctx) => {
      if (data.swimmers.length !== Number(data.numSwimmers)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['numSwimmers'],
          message: 'Le nombre de nageurs ne correspond pas aux fiches affichées.',
        });
      }
    });
}

export { emptySwimmer };