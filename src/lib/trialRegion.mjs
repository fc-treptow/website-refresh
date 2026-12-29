// @ts-check
// Herkunftsprüfung für das Probetraining-Formular: Aus welchem Land wird abgeschickt?
// Vercel liefert das Land zur IP-Adresse im Kopf "x-vercel-ip-country". Die IP selbst wird nicht
// verwendet. Entscheidend ist nur der Ort des Absendens, nie Name, Sprache oder Staatsangehörigkeit.
// Genutzt von api/probetraining.mjs und api/auslandsbericht.mjs.

// EU, EWR und Schweiz: Anfragen kommen durch, im Betreff steht [Ausland]
const nearby = new Set([
  'AT', 'BE', 'BG', 'CY', 'CZ', 'DK', 'EE', 'ES', 'FI', 'FR', 'GR', 'HR', 'HU', 'IE', 'IT', 'LT', 'LU',
  'LV', 'MT', 'NL', 'PL', 'PT', 'RO', 'SE', 'SI', 'SK', 'IS', 'LI', 'NO', 'CH',
]);

/** @typedef {{ country: string, status: 'home' | 'nearby' | 'blocked' }} Region */

/**
 * Ist das Land unbekannt (lokal, Tor, Ausfall der Erkennung), geht die Anfrage normal durch.
 * @param {string | null | undefined} header
 * @returns {Region}
 */
export function regionOf(header) {
  const country = (header ?? '').trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(country) || country === 'XX' || country === 'ZZ') return { country: '', status: 'home' };
  if (country === 'DE') return { country, status: 'home' };
  return { country, status: nearby.has(country) ? 'nearby' : 'blocked' };
}

/** @param {string} country */
export function countryName(country) {
  try {
    return new Intl.DisplayNames(['de'], { type: 'region' }).of(country) ?? country;
  } catch {
    return country;
  }
}
