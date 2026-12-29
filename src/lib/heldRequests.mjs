// @ts-check
// Blockierte Probetraining-Anfragen (siehe trialRegion.mjs) für den Wochenbericht.
// Sie liegen bis zum Bericht als E-Mail im Postfach noreply@, es gibt keine Datenbank.
// api/probetraining.mjs legt sie ab, api/auslandsbericht.mjs fasst sie zusammen.
import { countryName } from './trialRegion.mjs';

/** @typedef {import('./trialValidate.mjs').TrialRequest} TrialRequest */
/** @typedef {TrialRequest & { country: string, teamName: string, at: string }} HeldRequest */

// Nicht mit "Probetraining:" beginnen, danach filtert das Postfach kontakt@
export const HELD_SUBJECT = 'Auslandsanfrage zurueckgehalten';

/** @param {HeldRequest} held */
export function heldMail(held) {
  return { subject: `${HELD_SUBJECT}: ${held.country}`, text: JSON.stringify(held) };
}

/** @param {string} text @returns {HeldRequest | null} */
export function parseHeld(text) {
  try {
    const h = JSON.parse(text);
    return h && typeof h.name === 'string' && typeof h.email === 'string' && typeof h.country === 'string' ? h : null;
  } catch {
    return null;
  }
}

/** @param {HeldRequest[]} list @param {number} [unreadable] Mails, die sich nicht lesen ließen */
export function reportMail(list, unreadable = 0) {
  const sorted = [...list].sort((a, b) => a.at.localeCompare(b.at));
  /** @type {Map<string, number>} */
  const counts = new Map();
  for (const h of sorted) counts.set(h.country, (counts.get(h.country) ?? 0) + 1);
  const n = sorted.length;
  const lines = [
    n ? `${n} ${n === 1 ? 'Anfrage wurde' : 'Anfragen wurden'} seit dem letzten Bericht blockiert, weil sie von außerhalb der EU, des EWR und der Schweiz abgeschickt ${n === 1 ? 'wurde' : 'wurden'}.` : 'Seit dem letzten Bericht wurde keine Anfrage blockiert.',
    '',
  ];
  if (n) {
    lines.push('Nach Land:');
    for (const [c, k] of [...counts].sort((a, b) => b[1] - a[1])) lines.push(`- ${countryName(c)}: ${k}`);
    lines.push('', 'Bitte kurz prüfen: Wohnt jemand davon schon in Berlin oder im Umland (Urlaub, VPN)?', 'Dann die Person direkt anschreiben. Sie hat auf der Website nur den Hinweis gesehen, keine E-Mail bekommen.', '');
  }
  sorted.forEach((h, i) => {
    lines.push(
      '----------------------------------------',
      `${i + 1}. ${h.name}, ${h.age}, abgeschickt aus: ${countryName(h.country)}`,
      `Zeit: ${new Date(h.at).toLocaleString('de-DE', { timeZone: 'Europe/Berlin', dateStyle: 'short', timeStyle: 'short' })}`,
      `E-Mail: ${h.email}`,
      `Telefon: ${h.phone || '–'}`,
      `Wunsch-Team: ${h.teamName || 'kein Wunsch'}`,
      'Kurz zur Person:',
      h.experience || '–',
      '',
    );
  });
  if (unreadable) lines.push(`${unreadable} Mail(s) in noreply@ ließen sich nicht lesen und liegen dort noch im Posteingang.`, '');
  lines.push('--', 'Automatischer Wochenbericht von fc-treptow.de. Bitte nach spätestens sechs Monaten löschen.');
  return { subject: `Probetraining-Filter: ${n} blockierte ${n === 1 ? 'Anfrage' : 'Anfragen'}`, text: lines.join('\n') };
}
