# Plan de corrections — formulaire de contact

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Faire que chaque formulaire envoie exactement ce que la personne a saisi, avec des messages qui correspondent aux règles, et un bouton qui reste occupé pendant l’appel FormCarry.

**Architecture:** Un module `schema.ts` porte les règles Zod communes. `formcarry.ts` envoie la requête, retire le pot de miel et abandonne au bout de 12 secondes. Les quatre formulaires React existants appellent ces deux modules. Le choix de carte et l’URL restent dans `Form.tsx`. Pas de découpage dynamique : une fois le schéma partagé, le gain d’un `React.lazy` est trop faible pour le risque.

**Tech Stack:** Astro, React 19, react-hook-form 7.92, Zod 3.25, `@hookform/resolvers`. Pas de suite de tests. La vérification est le parcours navigateur décrit dans chaque lot, avec `window.fetch` remplacé dans la console. Aucun envoi réel vers FormCarry.

## Contraintes

- Textes d’interface en français. Ne pas reformuler les textes marketing ni les descriptions de niveaux dans `src/assets/data/levels.ts`.
- Pas de nouvelle dépendance.
- Pas de nouveau fichier de composant React. `schema.ts` est un module de règles, pas un composant.
- Pas de commit tant que Romain ne le demande pas.
- Pendant la vérification, remplacer `window.fetch` avant tout clic sur Envoyer. Un essai précédent a déjà déposé au moins un message de test (Martin, Léa, lea@example.com, 13100 Aix) dans FormCarry.
- Le `dangerouslySetInnerHTML` des aides de niveau reste : le HTML vient du dépôt, pas de la saisie.
- Le `outline: none` du radio dans `OptionsRadioBtn.scss` reste : le focus visible est déjà dessiné sur la carte via `.card:has(.radio:focus-visible)`.
- Tokens uniquement via `var(--*)`.

## Fichiers

- Créer : `src/components/forms/schema.ts` — règles Zod et `todayIsoDate`.
- Modifier : `src/utils/formcarry.ts` — timeout, `submitIfHuman`, `hasFormEndpoint`.
- Modifier : `src/components/forms/ContactForm.tsx`, `AquaversaryForm.tsx`, `SurveillanceForm.tsx`, `SwimmingForm.tsx` — brancher le schéma, rendre la promesse, n’afficher que les champs utiles.
- Modifier : `src/components/forms/Form.tsx` — une entrée d’historique par choix, écoute de `popstate`.
- Modifier : `src/components/forms/OptionsRadioBtn.tsx` — un seul appel au choix.
- Modifier : `src/components/forms/HoneyPot/HoneyPot.tsx` — retiré de l’arbre d’accessibilité.
- Modifier : `src/components/forms/Form.scss`, `src/components/forms/SubmitBtn.scss` — transitions explicites.

## Hors de ce plan

- Import dynamique des formulaires.
- Nouveau composant `SwimmerFields`.
- Réécriture du HTML des niveaux.
- Changement du contour du radio.

---

### Task 1: Règles communes, envoi et formulaire contact

Le formulaire contact valide, envoie et libère le bouton. Les trois autres formulaires ne sont pas encore branchés.

**Files:**
- Create: `src/components/forms/schema.ts`
- Modify: `src/utils/formcarry.ts`
- Modify: `src/components/forms/ContactForm.tsx`
- Modify: `src/components/forms/HoneyPot/HoneyPot.tsx`

**Interfaces:**
- Consumes: `FORMCARRY_ENDPOINTS.CONTACT`
- Produces:
  - `personName(max: number, label?: string)` — chaîne nettoyée, 2 lettres minimum, apostrophes admises. Le message reprend `label` (`Le nom` par défaut, `Le prénom` pour le prénom).
  - `childrenFirstNames` — même règle, avec la virgule en plus
  - `phoneSchema`, `emailSchema`, `messageSchema(min: number)`, `rgpdSchema`, `honeypotSchema`, `contactSchema`
  - `todayIsoDate(): string`
  - `hasFormEndpoint(name: keyof typeof FORMCARRY_ENDPOINTS): boolean`
  - `submitIfHuman<T extends { honeypot: string }>(endpoint: string | undefined, data: T): Promise<'sent' | 'bot' | 'failed'>`

- [ ] **Step 1: Créer le schéma partagé**

Créer `src/components/forms/schema.ts` :

```ts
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
  .max(100, 'L’adresse mail ne doit pas dépasser 100 caractères.');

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
  message: 'Cochez cette case pour que Maître-Baigneur puisse vous recontacter.',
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
```

`personName(30)` sert au nom, `personName(30, 'Le prénom')` au prénom. Le lot 3 donne aux prénoms d’enfants le schéma `childrenFirstNames`, qui accepte la virgule annoncée dans l’aide.

- [ ] **Step 2: Remplacer l’envoi FormCarry**

Remplacer le contenu de `src/utils/formcarry.ts` par :

```ts
export const FORMCARRY_ENDPOINTS = {
  CONTACT: import.meta.env.PUBLIC_FORMCARRY_CONTACTFORM_ENDPOINT,
  AQUAVERSAIRE: import.meta.env.PUBLIC_FORMCARRY_AQUAVERSAIREFORM_ENDPOINT,
  EVENT: import.meta.env.PUBLIC_FORMCARRY_EVENTFORM_ENDPOINT,
  SWIMMING: import.meta.env.PUBLIC_FORMCARRY_SWIMMINGFORM_ENDPOINT,
} as const;

const SUBMIT_TIMEOUT_MS = 12_000;

export function hasFormEndpoint(name: keyof typeof FORMCARRY_ENDPOINTS): boolean {
  return Boolean(FORMCARRY_ENDPOINTS[name]);
}

export const submitForm = async (endpoint: string, data: Record<string, unknown>) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      return { success: false, error: `HTTP ${response.status}` };
    }

    return { success: true };
  } catch (error) {
    const timedOut = error instanceof Error && error.name === 'AbortError';
    return { success: false, error: timedOut ? 'Délai dépassé' : 'Erreur réseau' };
  } finally {
    clearTimeout(timer);
  }
};

export async function submitIfHuman<T extends { honeypot: string }>(
  endpoint: string | undefined,
  data: T
): Promise<'sent' | 'bot' | 'failed'> {
  if (data.honeypot !== '') return 'bot';
  if (!endpoint) return 'failed';

  const { honeypot: _honeypot, ...payload } = data;
  const result = await submitForm(endpoint, payload);
  return result.success ? 'sent' : 'failed';
}
```

Supprimer `validateEndpoints`. Ne plus écrire le corps de la réponse dans la console.

- [ ] **Step 3: Cacher le pot de miel aux lecteurs d’écran**

Remplacer le JSX de `src/components/forms/HoneyPot/HoneyPot.tsx` par :

```tsx
return (
  <div className="visually-hidden" aria-hidden="true">
    <label htmlFor="honeypot">Ne pas remplir ce champ</label>
    <input
      type="text"
      id="honeypot"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      {...register('honeypot')}
    />
  </div>
);
```

- [ ] **Step 4: Brancher le formulaire contact**

Dans `ContactForm.tsx` :

1. Supprimer le schéma local et l’appel à `validateEndpoints` placé avant les hooks.
2. Importer `contactSchema` et les helpers.

```tsx
import { contactSchema } from './schema.ts';
import { FORMCARRY_ENDPOINTS, hasFormEndpoint, submitIfHuman } from '../../utils/formcarry.ts';

type ContactInput = z.input<typeof contactSchema>;
type ContactOutput = z.output<typeof contactSchema>;
```

3. Les hooks passent en premier. Le contrôle d’endpoint vient après.

```tsx
const ContactForm = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmissionSuccessful, setIsSubmissionSuccessful] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactInput, unknown, ContactOutput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      firstName: '',
      email: '',
      tel: '',
      message: '',
      honeypot: '',
      rgpd: false,
    },
  });

  const onSubmit = async (data: ContactOutput) => {
    const status = await submitIfHuman(FORMCARRY_ENDPOINTS.CONTACT, data);
    setIsSubmissionSuccessful(status !== 'failed');
    if (status !== 'failed') reset();
    setIsModalOpen(true);
  };

  if (!hasFormEndpoint('CONTACT')) {
    return (
      <div className="error-message">
        <p>Configuration des endpoints FormCarry manquante. Veuillez contacter l'administrateur.</p>
      </div>
    );
  }

  return ( /* JSX inchangé sauf les attributs ci-dessous */ );
};
```

`handleSubmit(onSubmit)` remplace `handleSubmit(handleFormSubmit)`. `onSubmit` est déjà une fonction async : React Hook Form garde `isSubmitting` vrai jusqu’à la fin de `submitIfHuman`.

4. Sur les champs, ajouter :

- e-mail : `spellCheck={false}`
- téléphone : `inputMode="tel"`
- le `<small id="tel-hint">` devient `Exemple : 06 12 12 12 12 ou +33 6 12 12 12 12`

Le reste du JSX (labels, `aria-invalid`, `aria-describedby`, RGPD, bouton) reste en place.

- [ ] **Step 5: Vérifier dans le navigateur**

Lancer `pnpm dev` si besoin et ouvrir l’URL affichée, page `/contact?option=autres-questions-ou-suggestions`.

Dans la console, avant tout envoi valide :

```js
let releaseFetch;
window.fetch = () => new Promise((resolve) => {
  releaseFetch = () => resolve(new Response('ok', { status: 200 }));
});
```

Parcours :

1. Envoyer le formulaire vide. Six messages apparaissent. Le focus est dans Nom.
2. Nom `   ` (espaces seuls) : le message de nom reste.
3. Nom `D'Angelo` : le message de nom disparaît.
4. Téléphone `06 12 12 12 12` : pas d’erreur téléphone. Téléphone `1234567` : le message parle de 10 à 15 chiffres.
5. Remplir une saisie valide, cocher la case, cliquer Envoyer. Le bouton affiche `Envoi en cours…`, est désactivé, et `aria-busy="true"` tant que `releaseFetch` n’est pas appelé.
6. Appeler `releaseFetch()`. La modale de succès s’ouvre, Échap la ferme, les champs sont vides.
7. Remplir à nouveau, mettre `bot` dans `#honeypot`, envoyer. La modale de succès s’ouvre et `window.fetch` n’est pas rappelé.
8. Dans l’arbre d’accessibilité, le champ « Ne pas remplir ce champ » est absent.

---

### Task 2: Aquaversaire et surveillance

Même contrat d’envoi que le contact. Seul le dernier champ texte change.

**Files:**
- Modify: `src/components/forms/schema.ts`
- Modify: `src/components/forms/AquaversaryForm.tsx`
- Modify: `src/components/forms/SurveillanceForm.tsx`

**Interfaces:**
- Consumes: `personName`, `emailSchema`, `phoneSchema`, `messageSchema`, `rgpdSchema`, `honeypotSchema`, `submitIfHuman`, `hasFormEndpoint`
- Produces: `aquaversarySchema`, `surveillanceSchema`

- [ ] **Step 1: Ajouter les deux schémas**

À la fin de `schema.ts` :

```ts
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
```

- [ ] **Step 2: Brancher Aquaversaire**

Même ordre que `ContactForm` : hooks d’abord, `hasFormEndpoint('AQUAVERSAIRE')` ensuite. Types :

```ts
type AquaversaryInput = z.input<typeof aquaversarySchema>;
type AquaversaryOutput = z.output<typeof aquaversarySchema>;
```

`useForm<AquaversaryInput, unknown, AquaversaryOutput>` avec `zodResolver(aquaversarySchema)`.

```ts
const onSubmit = async (data: AquaversaryOutput) => {
  const status = await submitIfHuman(FORMCARRY_ENDPOINTS.AQUAVERSAIRE, data);
  setIsSubmissionSuccessful(status !== 'failed');
  if (status !== 'failed') reset();
  setIsModalOpen(true);
};
```

`onSubmit={handleSubmit(onSubmit)}`. E-mail `spellCheck={false}`. Téléphone `inputMode="tel"`. Le hint téléphone devient `Exemple : 06 12 12 12 12 ou +33 6 12 12 12 12`. L’exemple du message se termine par `…`, pas par `...`.

Supprimer le schéma Zod local, `validateEndpoints` et `handleFormSubmit`.

- [ ] **Step 3: Brancher la surveillance**

Même geste avec `surveillanceSchema`, `FORMCARRY_ENDPOINTS.EVENT` et `hasFormEndpoint('EVENT')`. Le champ long reste `info`. Mêmes attributs e-mail, téléphone et hint. L’exemple sous `info` se termine par `…`.

- [ ] **Step 4: Vérifier dans le navigateur**

Garder le `fetch` bloqué du lot 1.

1. `/contact?option=organiser-un-aquaversaire`. Saisie valide, nom `D'Angelo`, téléphone `06 12 12 12 12`. Le bouton passe à `Envoi en cours…` jusqu’à `releaseFetch()`.
2. `/contact?option=securiser-un-evenement`. Un texte `info` de 9 caractères est refusé. Un texte de 10 caractères avec la case cochée ouvre la même attente, puis la modale après `releaseFetch()`.
3. Le JSON qui aurait été envoyé ne contient pas la clé `honeypot`. Pour le voir, logger `opts.body` dans le faux `fetch` avant de résoudre.

---

### Task 3: Cours à domicile et nombre de nageurs

Le nombre affiché et le tableau envoyé deviennent la même valeur. Revenir de 3 nageurs à 1 retire les fiches 2 et 3 du payload.

**Files:**
- Modify: `src/components/forms/schema.ts`
- Modify: `src/components/forms/SwimmingForm.tsx`

**Interfaces:**
- Consumes: `personName`, `childrenFirstNames`, `emailSchema`, `phoneSchema`, `messageSchema`, `rgpdSchema`, `honeypotSchema`, `todayIsoDate`, `submitIfHuman`, `hasFormEndpoint`, `levels` depuis `@assets/data/levels.ts`
- Produces: `swimmingSchema(levelSlugs: readonly string[])`, `emptySwimmer`, `addressSchema`, `zipCodeSchema`, `citySchema`, `birthDateSchema`

- [ ] **Step 1: Ajouter adresse, code postal, date et schéma domicile**

À la fin de `schema.ts` :

```ts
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
```

`PERSON` et `withLetters` sont déjà dans le fichier du lot 1. Les réutiliser, ne pas les redéclarer.

- [ ] **Step 2: Une seule source pour le nombre de nageurs**

Dans `SwimmingForm.tsx`, à côté de `LEVEL_SLUGS` et en dehors du composant :

```ts
import { emptySwimmer, swimmingSchema, todayIsoDate } from './schema.ts';
import { FORMCARRY_ENDPOINTS, hasFormEndpoint, submitIfHuman } from '../../utils/formcarry.ts';

const LEVEL_SLUGS = [...levels.map((level) => level.slug), 'parent-enfant'] as const;
const schema = swimmingSchema(LEVEL_SLUGS);

type SwimmingInput = z.input<typeof schema>;
type SwimmingOutput = z.output<typeof schema>;
```

Dans le composant, supprimer `useState` de `numSwimmers` et `handleNumSwimmersChange`.

```ts
const {
  register,
  handleSubmit,
  watch,
  getValues,
  setValue,
  formState: { errors, isSubmitting },
  reset,
} = useForm<SwimmingInput, unknown, SwimmingOutput>({
  resolver: zodResolver(schema),
  shouldUnregister: true,
  defaultValues: {
    name: '',
    firstName: '',
    email: '',
    address: '',
    zipCode: '',
    city: '',
    tel: '',
    dispo: '',
    numSwimmers: '1',
    swimmers: [emptySwimmer],
    honeypot: '',
    rgpd: false,
  },
});

const swimmerCount = Number(watch('numSwimmers') || '1');
const level0 = watch('swimmers.0.level');
const level1 = watch('swimmers.1.level');
const level2 = watch('swimmers.2.level');
const levelByIndex = [level0, level1, level2];

const { onChange: onNumChange, ...numField } = register('numSwimmers');

const handleNumChange = async (event: React.ChangeEvent<HTMLSelectElement>) => {
  await onNumChange(event);
  const nextCount = Number(event.target.value);
  const current = getValues('swimmers');
  const next = Array.from({ length: nextCount }, (_, index) => current[index] ?? emptySwimmer);
  setValue('swimmers', next);
};
```

Le select n’a plus de `value` contrôlé par un state local :

```tsx
<label htmlFor="numSwimmers">Nombre de nageurs</label>
<select id="numSwimmers" {...numField} onChange={handleNumChange}>
  <option value="1">1 nageur</option>
  <option value="2">2 nageurs</option>
  <option value="3">3 nageurs</option>
</select>
{errors.numSwimmers?.message && (
  <p id="numSwimmers-error" className="error-message" role="alert">
    {errors.numSwimmers.message}
  </p>
)}
```

La liste des fiches devient `Array.from({ length: swimmerCount }, (_, index) => …)`. L’aide de niveau lit `levelByIndex[index]`, plus `watch('swimmers')`.

La date utilise la date locale :

```tsx
max={todayIsoDate()}
```

Code postal : `inputMode="numeric"` et `maxLength={5}` en plus du `pattern="\d{5}"` déjà présent. E-mail : `spellCheck={false}`. Téléphone : `inputMode="tel"` et le hint du lot 1. Le hint des prénoms d’enfants reste « séparer les prénoms par une virgule » : `childrenFirstNames` l’autorise.

`hasFormEndpoint('SWIMMING')` est testé après les hooks. `validateEndpoints` disparaît.

- [ ] **Step 3: Envoyer les nageurs encore affichés**

```ts
function formatSwimmers(swimmers: { name: string; dob: string; level: string }[]) {
  return swimmers
    .map((swimmer, index) =>
      [
        `Baigneur ${index + 1}:`,
        `- Nom: ${swimmer.name}`,
        `- Date de naissance: ${swimmer.dob}`,
        `- Niveau: ${swimmer.level}`,
      ].join('\n')
    )
    .join('\n\n');
}

const onSubmit = async (data: SwimmingOutput) => {
  const payload = { ...data, swimmers: formatSwimmers(data.swimmers) };
  const status = await submitIfHuman(FORMCARRY_ENDPOINTS.SWIMMING, payload);
  setIsSubmissionSuccessful(status !== 'failed');
  if (status !== 'failed') reset();
  setIsModalOpen(true);
};
```

`onSubmit={handleSubmit(onSubmit)}`.

- [ ] **Step 4: Vérifier dans le navigateur**

`/contact?option=lecons-de-natation-a-domicile`, avec le faux `fetch` qui enregistre `opts.body` puis reste en attente.

1. Prénom `Léa, Tom` : pas d’erreur de prénom.
2. Adresse `12 bis, apt. 3` : pas d’erreur d’adresse.
3. Code postal `1310` : message « 5 chiffres ». Code postal `75001` : message des départements 13 et 84. Code postal `13100` : pas d’erreur.
4. Choisir 3 nageurs et n’en remplir qu’un. L’envoi affiche les erreurs des fiches 2 et 3. Aucun appel `fetch`.
5. Remplir les trois fiches, revenir à 1 nageur, compléter le reste, cocher la case, envoyer. Le corps JSON a `numSwimmers` égal à `"1"` et le texte `swimmers` ne contient que `Baigneur 1`.
6. Le bouton reste sur `Envoi en cours…` jusqu’à la résolution du faux fetch. La modale s’ouvre ensuite.
7. Une date future est refusée avec le message « aujourd’hui ou dans le passé ».

---

### Task 4: Une entrée d’historique par carte

Le choix d’une carte ne pousse qu’une URL. Précédent réaffiche la carte précédente.

**Files:**
- Modify: `src/components/forms/OptionsRadioBtn.tsx`
- Modify: `src/components/forms/Form.tsx`

**Interfaces:**
- Consumes: `optionsData` de `src/assets/data/formOptions.json` (`slug`, `formComponent`)
- Produces: l’URL `/contact?option=<slug>` et l’état `selectedOption` restent synchrones, y compris via Précédent

- [ ] **Step 1: Un seul événement sur le radio**

Dans `OptionsRadioBtn.tsx`, retirer la prop `onClick` de l’input. Garder `onChange={onSelect}` et `checked={isSelected}`.

- [ ] **Step 2: Pousser l’URL une fois et écouter Précédent**

Dans `Form.tsx`, remplacer les deux `useEffect` d’URL et `updateURL` par :

```tsx
const readOption = () => {
  const option = new URLSearchParams(window.location.search).get('option') ?? '';
  const known = optionsData.some((item: Option) => item.slug === option);
  return known ? option : '';
};

useEffect(() => {
  const sync = () => setSelectedOption(readOption());
  sync();
  window.addEventListener('popstate', sync);
  return () => window.removeEventListener('popstate', sync);
}, []);

const updateURL = (slug: string) => {
  if (slug === selectedOption) return;
  window.history.pushState({ option: slug }, '', `/contact?option=${slug}`);
  setSelectedOption(slug);
  setShouldScroll(true);
};
```

`onSelect` des radios appelle seulement `updateURL(option.slug)`. Un slug inconnu dans l’URL laisse le sélecteur vide, sans formulaire.

- [ ] **Step 3: Vérifier dans le navigateur**

1. Sur `/contact`, noter `history.length`. Choisir « Autres questions ». `history.length` augmente de 1, l’URL finit par `?option=autres-questions-ou-suggestions`.
2. Choisir « Aquaversaire », puis le bouton Précédent du navigateur. L’URL et la carte reviennent sur les autres questions, et le formulaire contact est de nouveau affiché.
3. Ouvrir `/contact?option=inconnue`. Aucune carte n’est cochée et aucun formulaire n’apparaît.
4. Recliquer la carte déjà cochée. `history.length` ne change pas.

---

### Task 5: Transitions explicites

Le survol garde le même mouvement. Le navigateur n’anime plus toutes les propriétés.

**Files:**
- Modify: `src/components/forms/Form.scss:258-267`
- Modify: `src/components/forms/SubmitBtn.scss:18-29`

**Interfaces:**
- Consumes: les tokens déjà utilisés (`--regular-border-radius`, `--color-primary`, `--color-secondary`, `--border-radius`, `--link-color-primary-hsl`)
- Produces: aucun changement de rendu au survol, hors `prefers-reduced-motion`

- [ ] **Step 1: Liste de bassins**

Dans `Form.scss`, le `li` de `.no-inputs ul` a deux fois `transition: all`. Le remplacer par :

```scss
transition: transform 0.3s ease-in-out;

&:hover {
  transform: translateX(1rem);
}

@media (prefers-reduced-motion: reduce) {
  transition: none;

  &:hover {
    transform: none;
  }
}
```

- [ ] **Step 2: Bouton d’envoi**

Dans `SubmitBtn.scss`, remplacer les deux `transition: all 0.3s ease` par une seule déclaration sur `.btn__regular` :

```scss
transition: color 0.3s ease, background-color 0.3s ease, border-color 0.3s ease;
```

Retirer la `transition` répétée dans `&:hover`.

- [ ] **Step 3: Vérifier dans le navigateur**

1. Ouvrir le formulaire « cours en bassin ». Au survol d’un bassin, le nom se décale encore vers la droite.
2. Avec « réduire les animations » activé dans le système, ce décalage ne se joue plus.
3. Le bouton Envoyer change toujours de fond au survol et garde son anneau de focus clavier.

---

## Couverture de l’audit

| Constat | Lot |
|---|---|
| Nageurs retirés de l’écran encore envoyés | 3 |
| Bouton jamais occupé, promesse non renvoyée | 1, 2, 3 |
| Deux entrées d’historique, Précédent ignoré | 4 |
| Nom d’espaces, apostrophe refusée | 1 |
| Virgule des prénoms refusée malgré l’aide | 3 |
| Téléphone : espaces refusés, 7 chiffres acceptés | 1 |
| Adresse avec point refusée, code postal à 4 chiffres, message de date faux | 3 |
| Pot de miel annoncé et échec silencieux | 1 |
| Schémas copiés quatre fois, `validateEndpoints` trop large, hooks après un return | 1, 2, 3 |
| `watch('swimmers')` à chaque frappe | 3 |
| `honeypot` présent dans le JSON, corps de réponse loggé, fetch sans délai | 1 |
| `transition: all` | 5 |

Le consentement `rgpd: true` reste dans le JSON : c’est la trace que la case a été cochée. Seul `honeypot` est retiré.
