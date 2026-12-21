/**
 * Mirrors the backend `CardRequest` constraints. Validating tighter here (for
 * example Ukrainian-only IBANs, or a 10-digit РНОКПП) would reject values the
 * API accepts.
 */
export const ibanRegex = /^[A-Z]{2}[0-9A-Z]{1,32}$/;

export const tinRegex = /^\d{8,20}$/;

export function normalizeIban(value: string): string {
  return value.replace(/\s+/g, "").toUpperCase();
}
