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