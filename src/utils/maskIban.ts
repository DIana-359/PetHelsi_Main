/** Renders an IBAN the way the card list shows it: `UA****1234`. */
export function maskIban(iban?: string | null): string {
  if (!iban) return "";

  const value = iban.replace(/\s+/g, "");
  if (value.length <= 6) return value;

  return `${value.slice(0, 2)}****${value.slice(-4)}`;
}
