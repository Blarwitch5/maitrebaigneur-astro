import { createContext, useContext } from 'react';
import type { Dictionary, Locale } from '@i18n/index';

export type FormLabels = Dictionary['forms'];

export interface FormTextValue {
  locale: Locale;
  t: FormLabels;
  /** Liens déjà traduits par la page Astro. */
  contactPath: string;
  legalHref: string;
  poolsHref: string;
}

const FormTextContext = createContext<FormTextValue | null>(null);

export const FormTextProvider = FormTextContext.Provider;

export function useFormText(): FormTextValue {
  const value = useContext(FormTextContext);
  if (!value) throw new Error('useFormText doit être utilisé dans <Form>.');
  return value;
}

/** Remplace {cle} par la valeur correspondante. */
export function fmt(text: string, vars: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? `{${key}}`));
}

/** Valeur ajoutée aux envois FormCarry : les mails restent en français. */
export function languageField(locale: Locale) {
  return { Langue: locale.toUpperCase() };
}
