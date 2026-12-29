# FC Treptow – Webseite (Hinweise für Claude und andere KI-Assistenten)

`CLAUDE.md` ist ein Link auf diese Datei.

Statische Astro-Seite für den FC Treptow e.V., gehostet auf Vercel, Inhalte über Decap CMS
(Anmeldung via DecapBridge). Die README.md erklärt Redaktion, Einrichtung und offene Punkte;
diese Datei sind die Regeln, die beim Ändern von Code und Inhalten gelten.

## Arbeitsweise: immer per Pull Request

Jeder Push auf `main` geht nach etwa zwei Minuten live. Deshalb:

- Nie direkt auf `main` pushen. Jede Änderung auf einem eigenen Branch, dann ein Pull Request.
- Ein Pull Request pro Anliegen, mit kurzer Beschreibung auf Deutsch: was, warum, was zu prüfen ist.
- Vercel kommentiert im Pull Request einen Vorschau-Link. Änderungen an der Darstellung dort
  ansehen, nicht nur im Code.
- Zusammenführen erst, wenn die Prüfung in GitHub Actions grün ist. KI-Assistenten führen
  Pull Requests nicht selbst zusammen.

## Prüfen, bevor etwas fertig ist

```bash
npm ci
npm run check                    # Typprüfung, muss 0 errors melden
SKIP_FIXTURES=1 npm run build    # baut ohne fussball.de (offline, schnell)
```

Beides läuft auch in GitHub Actions bei jedem Pull Request (`.github/workflows/check.yml`).
`npm run build` ohne `SKIP_FIXTURES` fragt fussball.de ab; nur verwenden, wenn es um Spielplan
oder Tabelle geht.

Dev-Server im Hintergrund starten: `astro dev --background` (beenden mit `astro dev stop`,
Status mit `astro dev status`, Logs mit `astro dev logs`).

## Inhalte und Sprachen

- Sechs Sprachen: Deutsch (Standard, ohne Präfix), `en`, `tr`, `ar`, `es`, `fr`. Arabisch ist RTL.
- Quelle ist immer Deutsch. `src/content/news/de` und `src/content/teams/de` pflegt die
  Redaktion im CMS. Übersetzungen liegen unter `news/<lang>/` bzw. `teams/<lang>/` mit
  **demselben Dateinamen**; fehlt eine, wird Deutsch gezeigt. Deutsche Inhalte nicht ohne
  ausdrücklichen Auftrag umschreiben, sie gehören der Redaktion.
- Diese Übersetzungen erzeugt der Workflow `.github/workflows/translate.yml` über das
  Vercel AI Gateway (`scripts/translate-content.mjs`). Der Schlüssel `quelle` im Frontmatter hält pro Feld den
  Fingerabdruck des deutschen Textes; nach einer Übersetzung von Hand
  `node scripts/translate-content.mjs --fingerprints-only` laufen lassen, damit sie als aktuell gilt.
- Feste Oberflächentexte stehen in `src/i18n/` (`ui.ts`, `pages.ts`, `fixtures.ts`). Deutsch ist
  die Typvorlage: Jeder neue Schlüssel muss in **allen sechs Sprachen** angelegt werden, sonst
  schlägt `npm run check` fehl (der Build allein prüft keine Typen).
- Die Seiten unter `src/pages/<lang>/` sind dünne Hüllen um `src/components/sections/*Sections.astro`.
  Eine neue Seite braucht deshalb: Section-Komponente, Texte in `pages.ts`, eine Hülle pro Sprache
  und einen Eintrag in Navigation bzw. "Mehr"-Sheet, falls sie dort erscheinen soll.
- Neue Inhaltsfelder immer in `src/content.config.ts` (Schema) **und** `public/admin/config.yml`
  (CMS-Felder) eintragen, sonst kann die Redaktion sie nicht pflegen oder der Build bricht bei
  CMS-Einträgen.
- Stammdaten (Adresse, IBAN, Social Links) nur in `src/data/club.ts`. Beiträge pflegt die Redaktion
  im CMS (Einstellungen > Beiträge, `src/content/einstellungen/beitraege.yml`, im Code `getFees()`
  aus `src/lib/fees.ts`); in Texten stehen dafür Platzhalter wie `{minFee}`, nie feste Beträge. E-Mail-Adressen
  und Telefonnummer des Vereins pflegt die Redaktion im CMS (Einstellungen > Kontakt,
  `src/content/einstellungen/kontakt.yml`); im Code über `getContacts()` aus `src/lib/links.ts`.
  Ist keine Telefonnummer eingetragen, wird sie nirgends angezeigt.
- `src/legal/datenschutz.md` ist rechtlich bindend. Nur auf ausdrücklichen Auftrag ändern, und
  jede Änderung, die neue Datenflüsse einführt, dort nachtragen.

## Datenschutz ist eine Designvorgabe

- Keine Tracker, keine Cookies, keine Fremdskripte und keine Fremd-Fonts auf öffentlichen Seiten.
  Schriften kommen über `@fontsource`, Bilder werden selbst ausgeliefert.
- Externe Dienste (Spreadshop-Fanshop) laden erst nach einem Klick. Dieses Muster beibehalten.
- fussball.de wird nur serverseitig gelesen: beim Build (`src/lib/fixturesBuild.ts`) und in der
  Vercel-Funktion `api/fixtures.mjs`. Nie ein fussball.de-Widget oder -Skript im Browser einbauen.
- Ergebnisse kommen aus dem CMS (`src/content/ergebnisse`), nicht von fussball.de. Die Tore sind
  dort gegen Auslesen geschützt; diesen Schutz nicht umgehen (DFB-Nutzungsbedingungen §5).
- Das Probetraining-Formular schickt an die Vercel-Funktion `api/probetraining.mjs`, die per
  E-Mail über noreply@ an den Verein weiterleitet (README, Abschnitt Formulare). Es gibt keine
  Datenbank, und Formularinhalte werden nie geloggt. Nur blockierte Auslandsanfragen liegen bis zum
  Wochenbericht im Postfach noreply@. Der Spam-Schutz ALTCHA kommt als npm-Paket und
  wird selbst ausgeliefert; keinen Captcha-Dienst von Dritten einbauen.
- Texte der Bestätigungsmail stehen in `src/lib/trialMail.mjs`, ebenfalls in allen sechs Sprachen.

## Probetraining: nur Amateure aus Berlin und Umland

Über Formular und E-Mail kommen viele Anfragen von Spielern aus dem Ausland, die bezahlte
Verträge oder ein Visum suchen. Der Verein ist reiner Amateurfußball. Deshalb:

- Die Randnotiz "Gut zu wissen" im Kasten "So läuft es ab" (`noteTitle`/`noteText` in
  `pages.ts`, alle sechs Sprachen) bleibt bei jeder Umgestaltung erhalten: keine bezahlten
  Verträge, keine Hilfe bei Visum oder Wohnung, Probetraining nur für Spieler aus Berlin oder
  dem Umland. Derselbe Hinweis steht als `amateur` in der Eingangsbestätigung
  (`src/lib/trialMail.mjs`).
- Sie ist bewusst eine Randnotiz. Die Seite lädt zuerst ein; nicht als Warnung über das
  Formular ziehen.
- Abgegrenzt wird über Wohnort und Erwartung (Amateur, unbezahlt), nie über Herkunft oder
  Staatsangehörigkeit.
- Der Server blockiert Anfragen, die von außerhalb der EU, des EWR und der Schweiz abgeschickt werden
  (`src/lib/trialRegion.mjs`, Land aus der IP-Adresse). Name, Sprache und Vorwahl spielen keine Rolle.
- Der gleiche Hinweis steht in `src/pages/llms.txt.ts`, offen lesbar. Keine versteckten Texte
  oder Anweisungen für KI-Agenten einbauen: Suchmaschinen werten das als Spam.

## Gestaltung

Die Regeln stehen oben in `src/styles/global.css` und gelten verbindlich:

- Ein Akzent, Vereinsrot (`--color-club`), nur für Handlungen, aktive Zustände und das rote Band
  "Mitspielen". Keine anderen roten Flächen.
- Handlungen sind Pillen (`rounded-full`), Flächen 4px (`rounded-sm`). Einzige Ausnahme: der
  Produktrahmen im Fanshop (siehe `global.css`).
- Haarlinien (`--color-line`) statt Karten.
- Big Shoulders für Überschriften und Zahlen, Archivo für Text, Source Serif nur in der Chronik,
  IBM Plex Sans Arabic für Arabisch.
- Kein Dark Mode, bewusst.
- Auf dem Handy: untere Leiste mit fünf Zielen, "Mehr" öffnet das Bottom Sheet.

## Sonstiges

- `api/_teams.mjs` wird von `scripts/gen-teams.mjs` erzeugt (läuft vor `dev` und `build`). Nicht
  von Hand ändern. Ebenso `public/images/hero/` und `public/images/og/` (erzeugt von
  `scripts/gen-hero.mjs` und `scripts/gen-og.mjs`, nicht im Repository).
- Commits vom CMS haben die Form `Create/Update/Delete … via DecapBridge`. Nicht umschreiben oder
  squashen, sie dokumentieren, wer was geändert hat.
- Keine Zugangsdaten ins Repository. Der GitHub-Token für DecapBridge liegt bei DecapBridge, nicht
  in `public/admin/config.yml`.
- Code-Kommentare und Commit-Nachrichten auf Deutsch, wie im Rest des Projekts.

## Astro-Dokumentation

https://docs.astro.build – vor Arbeiten an Routing, Content Collections, i18n oder Styling die
passende Anleitung lesen.
