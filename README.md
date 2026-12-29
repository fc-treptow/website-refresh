# FC Treptow e.V. – Webseite

Neubau von fc-treptow.de als statische Astro-Seite. Sechs Sprachen (Deutsch als Standard, Englisch,
Türkisch, Arabisch, Spanisch, Französisch), gepflegt wird nur Deutsch. Spielplan und Tabellen kommen
automatisch von fussball.de. Kein Tracking, keine Cookies, keine Fremdskripte auf den öffentlichen Seiten.

## Umgebungen

| Was | Adresse |
|---|---|
| Live-Seite | https://www.fc-treptow.de |
| Redaktion (CMS) | https://www.fc-treptow.de/admin |
| Vorschau je Pull Request | Vercel kommentiert den Link automatisch im Pull Request |
| Quellcode | https://github.com/fc-treptow/website-refresh |
| Lokal | http://localhost:4321 (Redaktion lokal: http://localhost:4321/admin/index.html) |

Das Vercel-Projekt und das GitHub-Repository gehören vollständig der Vereinsorganisation `fc-treptow`.
Jeder Push auf `main` (auch aus dem CMS) geht nach etwa zwei Minuten live.

Livegang am 15.11.2026. `fc-treptow.de` und `fct-website-refresh.vercel.app` leiten auf
`https://www.fc-treptow.de` um; in Vercel ist `SITE_URL=https://www.fc-treptow.de` gesetzt. Die Domain
liegt bei IONOS, die E-Mail (MX) weiterhin bei Google Workspace.

Die ältere Adresse **fc-treptow-site.vercel.app** war die Version aus dem früheren GitHub-Repository.
Sie ist nicht mehr maßgeblich, wird aus diesem Repository nicht mehr aktualisiert und sollte gelöscht
oder auf die neue Adresse umgeleitet werden.

## Für die Redaktion (ohne Technik)

Die Inhalte werden unter **https://www.fc-treptow.de/admin** gepflegt. Anmeldung mit E-Mail
und Passwort. Was gespeichert wird, ist nach etwa zwei Minuten online.

Dort gibt es diese Bereiche:

| Bereich | Was man dort macht |
|---|---|
| Neuigkeiten | Beiträge schreiben, mit Foto. Erscheinen auf der Startseite und unter News. |
| Seiten (Info) | Eigene Seiten unter /info/…, die keine News sind, z. B. als Ziel für den Hinweisbanner (Anleitung, Einladung, Platzsperre). Nicht im Menü, nur per Link erreichbar. Freiwillig: "Gültig bis" (danach steht dort nur noch "nicht mehr aktuell") und "Vor Suchmaschinen verbergen". Wird automatisch übersetzt. |
| Mannschaften | Trainingszeiten, Trainer, Mannschaftsfotos ändern. Das Mannschaftsfoto erscheint auch im Bildwechsel oben auf der Startseite. Die Trainingszeiten stehen automatisch auch auf Kontakt, Mitgliedschaft und Probetraining, die Zahl der Teams auf der Startseite. |
| Ergebnisse | Die Spiele legt die Seite jeden Morgen selbst aus dem Spielplan an. Nach dem Spiel nur den Eintrag öffnen und die Tore eintragen (unsere zuerst), am besten gleich nach der Ergebnismeldung im DFBnet. Bis dahin steht auf der Seite "Ergebnis folgt". Freundschaftsspiele und die Freizeitmannschaft selbst anlegen. |
| Vorstand | Namen, Ämter und Kontaktdaten. Wer als Vorsitzende/r und 2. Vorsitzende/r eingetragen ist, steht automatisch im Impressum und in der Datenschutzerklärung. |
| Vereinschronik | Spielzeiten der Chronik: jede neue Saison oben anlegen, am Saisonende Platz, Tore und Punkte nachtragen. Ligaleiter und der Text zur Gegenwart rechnen sich daraus. |
| Partner und Sponsoren | Logo, Name, Link. |
| Fanshop-Artikel | Auswahl für die Fanshop-Seite (Name, Preis, Foto, Link in den Shop). |
| Instagram-Beiträge | Ausgewählte Beiträge für die Startseite: Foto hochladen, Link zum Beitrag einfügen, kurz beschreiben. Die ersten vier nach Reihenfolge werden gezeigt. |
| Downloads (PDF) | Formulare und Ordnungen hochladen oder austauschen. |
| In Gedenken | Nachrufe. |
| Einstellungen › Hinweis | Streifen ganz oben auf der Seite, z. B. für Platzsperren oder Einladungen. An/aus, Info oder Wichtig, Text, freiwilliger Link, Anzeigen ab/bis (schaltet sich dann selbst ein und aus), alle Seiten oder nur Startseite. Text auf Deutsch, wird automatisch übersetzt. |
| Einstellungen | Kontakt: E-Mail-Adressen und Telefon. Beiträge: Monatsbeiträge, Preis bei Jahreszahlung, Aufnahmegebühr (die Seite rechnet den Jahresbetrag selbst aus). Links zu easyVerein: Mitgliedsantrag, Mitgliederbereich und die App in den Stores. Nur ändern, wenn sich wirklich etwas ändert. |

Faustregeln:

- Immer auf **Veröffentlichen** klicken, sonst bleibt es ein Entwurf.
- Fotos im Querformat, nicht größer als etwa 2 MB.
- Nur auf Deutsch schreiben. Mannschaften und News werden nach dem Speichern automatisch in alle
  anderen Sprachen übersetzt (Vercel AI Gateway, siehe unten "Übersetzungen"). Nach etwa 2 bis 3 Minuten sind
  alle Sprachen online.
- Spielplan und Tabelle muss niemand pflegen. Sie kommen von fussball.de. Ergebnisse dagegen
  trägt die Redaktion selbst ein (Bereich Ergebnisse).

## Redaktion einrichten (einmalig, technisch)

Die Redaktion ist Decap CMS. Damit sich die Redaktion **ohne GitHub-Konto** anmelden kann, läuft die
Anmeldung über [DecapBridge](https://decapbridge.com) (kostenlos bis 10 Personen):

1. Erledigt (25.09.2026): Seite "FC Treptow" bei DecapBridge, PKCE-Login, Werte stehen in
   `public/admin/config.yml`. Der GitHub-Token, mit dem DecapBridge ins Repository schreibt, ist
   **bei DecapBridge hinterlegt, nicht im Repository** (nie in `config.yml` eintragen, das Repository
   ist öffentlich). Er läuft ab und muss dann erneuert und bei DecapBridge ersetzt werden
   (github.com/settings/tokens, Fine-grained, nur `fc-treptow`, Contents + Pull requests Read/Write).
2. Erledigt: Redaktion per E-Mail in DecapBridge eingeladen. Neue Mitglieder dort einladen; sie
   bekommen einen Link und setzen ein Passwort.
3. Erledigt: Vercel-Projekt `fct-website-refresh` ist mit diesem GitHub-Repository verbunden und baut
   nach jeder Änderung (auch aus dem CMS) automatisch neu.

Lokal testen: `npx decap-server` in einem zweiten Terminal, dann http://localhost:4321/admin/index.html
öffnen (nutzt `local_backend: true`, keine Anmeldung nötig).

## Lokal starten

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # holt dabei Spielplan und Tabellen von fussball.de
```

`SKIP_FIXTURES=1 npm run build` baut ohne fussball.de (offline). `npm run check` prüft Typen und
fehlende Übersetzungsschlüssel. Beides läuft automatisch in GitHub Actions bei jedem Pull Request und
jedem Push auf `main` (`.github/workflows/check.yml`).

Regeln für KI-Assistenten (Claude & Co.) stehen in `AGENTS.md` (`CLAUDE.md` ist ein Link darauf).

## Wie die Seite aufgebaut ist

- `src/content/` – alle redaktionellen Inhalte als Markdown (das, was das CMS schreibt).
  - `news/de`, `teams/de` sind die Quelle. `news/en` usw. sind freiwillige Übersetzungen
    mit demselben Dateinamen. Fehlt eine, wird Deutsch gezeigt.
- `src/i18n/` – alle festen Oberflächentexte in sechs Sprachen. `ui.ts` (Navigation, Startseite),
  `pages.ts` (Unterseiten), `fixtures.ts` (Spielplan/Tabelle). Deutsch ist die Typvorlage: fehlt in
  einer Sprache ein Schlüssel, meldet `npm run check` einen Fehler (der Build allein prüft das nicht).
- `src/data/club.ts` – Stammdaten (Adresse, IBAN, Social Links).
- `src/content/einstellungen/beitraege.yml` – Mitgliedsbeiträge, im CMS unter Einstellungen › Beiträge.
- `src/content/einstellungen/kontakt.yml` – E-Mail-Adressen und Telefonnummer des Vereins,
  im CMS unter Einstellungen › Kontakt. Leere Telefonnummer = Nummer wird nicht angezeigt.
- `src/legal/datenschutz.md` – Datenschutzerklärung (Deutsch, rechtlich bindend).
- `src/lib/fussballde.mjs` – liest nächste Spiele und Tabelle von fussball.de (kein Widget, kein
  Fremdskript im Browser). Läuft beim Build und in `api/fixtures.mjs` (Vercel-Funktion, eine
  Stunde gecacht), damit die Seite auch ohne neuen Build aktuell bleibt.
- `src/styles/global.css` – Gestaltungsregeln stehen oben in der Datei.

### Gestaltung

Ein Akzent (Vereinsrot), nur für Handlungen. Haarlinien statt Karten. Big Shoulders für Überschriften
und Zahlen, Archivo für Text, Source Serif nur für die Chronik, IBM Plex Sans Arabic für Arabisch.
Auf dem Handy eine untere Leiste mit fünf Zielen, "Mehr" öffnet ein Bottom Sheet mit allem anderen und
der Sprachwahl.

## Übersetzungen

Mannschaften (`src/content/teams/de`), News (`src/content/news/de`), Info-Seiten (`src/content/seiten/de`) und der Hinweisbanner (`src/content/hinweis/de`) werden automatisch übersetzt:
Speichert jemand im CMS, startet der GitHub-Workflow **Übersetzen** (`.github/workflows/translate.yml`).
Er schickt die geänderten Texte über das Vercel AI Gateway an ein KI-Modell, schreibt Englisch, Türkisch, Arabisch, Spanisch und
Französisch nach `teams/<sprache>/` bzw. `news/<sprache>/` und committet das. Vercel baut danach neu.

- Übersetzt werden nur Texte: bei Mannschaften Kurzname, Bildunterschriften und Beschreibung, bei
  News Überschrift, Kurztext und Text. Namen, Liga, Zeiten, Links und Fotos kommen immer aus dem
  Deutschen. Gelöschte deutsche Einträge verlieren auch ihre Übersetzungen.
- Jede Übersetzungsdatei merkt sich unter `quelle` pro Feld einen Fingerabdruck des deutschen
  Textes. Neu übersetzt wird ein Feld nur, wenn sich das Deutsche geändert hat. Eine Übersetzung,
  die man auf GitHub von Hand verbessert, bleibt also stehen, bis sich das deutsche Original dieses
  Feldes ändert.
- Einrichtung (erledigt 19.10.2026): Im Vercel-Dashboard unter **AI Gateway** eine Karte
  hinterlegt (Vercel schaltet das monatliche Freiguthaben erst damit frei), unter **API Keys**
  einen Schlüssel angelegt und in GitHub als Repository-Secret `AI_GATEWAY_API_KEY` gespeichert.
  Ohne Schlüssel läuft der Workflow durch und übersetzt nichts.
- Kosten: Ein gespeicherter Eintrag braucht fünf Anfragen (eine pro Sprache) und kostet mit einem
  kleinen Modell Bruchteile eines Cents; das liegt weit innerhalb des Freiguthabens. Zur Sicherheit
  im AI Gateway unter **Budgets** ein Monatsbudget setzen, dann wird nie mehr abgebucht.
- Modell: Ohne weitere Angabe nimmt das Skript das erste verfügbare aus seiner Liste (Claude Haiku,
  sonst Gemini Flash oder GPT mini). Ein bestimmtes Modell legt man als Repository-Variable
  `TRANSLATE_MODEL` fest (Settings → Secrets and variables → Actions, Reiter "Variables"),
  z. B. `anthropic/claude-haiku-4.5`.
- Jede Übersetzung wird geprüft: gleiche Felder, gleich viele Bildunterschriften, alle Links und
  E-Mail-Adressen unverändert. Sonst wird neu angefragt bzw. der Workflow schlägt fehl, statt
  etwas Kaputtes zu speichern.
- Alles auf einmal nachholen: Actions → Übersetzen → Run workflow. Mit "Alles neu übersetzen"
  werden auch von Hand verbesserte Übersetzungen überschrieben.
- Lokal: `AI_GATEWAY_API_KEY=… node scripts/translate-content.mjs` (`--dry-run` zeigt nur, was passieren
  würde; `--fingerprints-only` merkt sich den aktuellen Stand als passend, ohne zu übersetzen).
- An das AI Gateway gehen nur öffentliche Texte der Seite, keine Daten von Besucherinnen und
  Besuchern.

## Formulare

### Probetraining (Betriebshandbuch)

Das Formular unter /probetraining schickt die Anfrage an die Vercel-Funktion
`api/probetraining.mjs`. Die verschickt zwei E-Mails über das Google-Workspace-Konto
**noreply@fc-treptow.de** (Absendername „FC Treptow Probetraining“):

1. **An den Verein:** immer an kontakt@, zusätzlich an die **Kontakt-E-Mail der Wunsch-Mannschaft**
   (CMS › Mannschaften › Kontakt-E-Mail). Steht dort kontakt@ oder nichts, geht sie nur an kontakt@.
   „Antworten“ geht direkt an die Spielerin oder den Spieler. Mit Telefonnummer steht ein
   WhatsApp-Link in der Mail.
2. **Eingangsbestätigung** an die angegebene Adresse, in der Sprache der Seite. Antworten darauf
   landen bei kontakt@.

**Auslandsfilter:** Der Server prüft, aus welchem Land abgeschickt wird (`src/lib/trialRegion.mjs`).

| Abgeschickt aus | Was passiert |
| --- | --- |
| Deutschland oder unbekannt | wie oben |
| EU, EWR, Schweiz | wie oben, Betreff „Probetraining: [Ausland] …“ |
| allen anderen Ländern | Hinweis auf der Seite, keine E-Mail an den Verein, keine Bestätigung |

Blockierte Anfragen liegen im Postfach noreply@. Montags zwischen 6 und 7 Uhr UTC schickt
`api/auslandsbericht.mjs` (Vercel Cron, `vercel.json`) eine Liste an **webmaster@** und verschiebt sie
in den Papierkorb. Der Bericht kommt auch bei null Anfragen. **Bleibt er aus:** in Vercel unter Logs
nach `auslandsbericht:` suchen. Berichte nach sechs Monaten löschen. Der Ordner Posteingang in
noreply@ darf für diese Mails keinen Filter haben, der sie archiviert oder weiterleitet.

Gespeichert wird nichts auf der Website. Alle Anfragen sammeln sich bei kontakt@ unter dem
Gmail-Label **Probetraining** (Filter: von noreply@, Betreff „Probetraining:“). Den Stand pflegt man
mit den Unter-Labels Neu, Kontaktiert, Termin, Mitglied, Abgesagt.

**Trainer wechselt:** im CMS bei der Mannschaft die Kontakt-E-Mail ändern, fertig. Am besten eine
Teamadresse (Google-Gruppe wie herren1@), dann ändert man nur die Mitglieder der Gruppe.

**Spam-Schutz:** ALTCHA (Open Source, läuft auf unserem Server, keine Cookies, kein Fremdskript;
`api/altcha.mjs`, `src/lib/altcha.mjs`), ein für Menschen unsichtbares Feld, eine Mindestzeit von
drei Sekunden, nur Anfragen von der eigenen Seite, keine Links im Freitext.

**Einstellungen in Vercel** (Project › Settings › Environment Variables, danach neu deployen):

| Variable | Wert |
| --- | --- |
| `SMTP_USER` | noreply@fc-treptow.de |
| `SMTP_PASS` | App-Passwort von noreply@ (myaccount.google.com/apppasswords) |
| `ALTCHA_HMAC_KEY` | lange Zufallszeichenkette, z. B. aus `openssl rand -hex 32` |
| `CRON_SECRET` | lange Zufallszeichenkette, Pflicht für den Wochenbericht |
| `REPORT_TO` | optional, Standard webmaster@fc-treptow.de |
| `MAIL_TO` | optional, Standard kontakt@fc-treptow.de |
| `SMTP_HOST` | optional, Standard smtp.gmail.com |
| `ALTCHA_DIFFICULTY` | optional, Standard 5000; höher, wenn trotzdem Spam ankommt |

**Wenn keine Anfragen mehr ankommen:** In Vercel unter Logs nach `probetraining:` suchen (dort steht
nur der Fehler, nie Formularinhalte). Häufigster Grund: Das Passwort von noreply@ wurde geändert.
Dann widerruft Google das App-Passwort. Neues App-Passwort erzeugen und `SMTP_PASS` ersetzen.

**Monatlich** (Kalendertermin für zwei Personen): eine Testanfrage über das Formular schicken und
bei kontakt@ suchen nach `label:probetraining older_than:6m -label:probetraining-mitglied`, Treffer
löschen (Löschfrist aus der Datenschutzerklärung).

**Lokal testen:** `MAIL_DRY_RUN=1` setzt den Versand aus und gibt die Mails in der Konsole aus.

Mitgliedsantrag und Mitgliederbereich laufen über easyVerein und sind nur verlinkt (neuer Tab, mit
Hinweis auf easyVerein und die Domain), nicht eingebettet. Beide Adressen pflegt die Redaktion im CMS
unter **Einstellungen › Links**. Die frühere Anmeldung mit Freischalt-Code gibt es nicht mehr;
`/anmeldung` leitet auf den Mitgliedsantrag weiter.

## Fanshop

Der Shop läuft bei Spreadshirt (fc-treptow-fanshop.myspreadshop.de) und ist auf /shop **eingebettet**
(Spreadshop-Plugin), inklusive Artikelansicht, Warenkorb und Kasse. Aus Datenschutzgründen lädt er
erst nach einem Klick ("Shop hier öffnen"); vorher geht keine Anfrage an Spreadshirt. Die
Artikelkarten auf Start- und Shopseite sind eine von Hand gepflegte Auswahl (CMS: Fanshop-Artikel)
und öffnen den jeweiligen Artikel im eingebetteten Shop.

## Instagram (optional)

Der Instagram-Bereich auf der Startseite zeigt einen kurzen Hinweis mit "Folgen"-Knopf und bis zu
vier Beiträge. Woher die Beiträge kommen, entscheidet sich beim Build:

1. Sind `INSTAGRAM_ACCESS_TOKEN` und `INSTAGRAM_BUSINESS_ACCOUNT_ID` in Vercel gesetzt, die
   neuesten Beiträge direkt von Instagram. Einrichtung in `src/lib/instagram.ts`. Bilder werden
   beim Build heruntergeladen und selbst ausgeliefert.
2. Sonst (oder wenn das Token abgelaufen ist) die Auswahl aus dem CMS (Instagram-Beiträge).
   Die Fotos liegen in `public/images/instagram` und werden von `scripts/gen-news-images.mjs`
   verkleinert.
3. Ist beides leer, nur der Hinweis mit dem Knopf, keine Bilder.

Umschalten auf die automatische Anbindung braucht keine Codeänderung, nur die Umgebungsvariablen
und einen neuen Build. Offen danach: täglicher Neubau, damit neue Beiträge erscheinen, und
automatisches Erneuern des Tokens (läuft nach etwa 60 Tagen ab).

## Offene Punkte nach dem Livegang

1. Datenschutzerklärung vom Vorstand prüfen lassen. Offene Annahmen sind unten in der Datei
   `src/legal/datenschutz.md` nicht markiert, deshalb hier: kein Datenschutzbeauftragter benannt;
   AV-Vertrag mit Vercel muss im Vercel-Konto akzeptiert sein; E-Mail-Anbieter ist als
   Auftragsverarbeiter beschrieben; Löschfristen (Probetraining 6 Monate) müssen gelebt werden.
   Abschnitt 7 nennt fussball.de noch als Quelle der Ergebnisse; die kommen inzwischen aus dem CMS.
2. Alte Adresse **fc-treptow-site.vercel.app** ist noch online, ohne `noindex` und mit eigener
   Canonical-Adresse. Im Vercel-Konto das alte Projekt löschen oder auf `https://www.fc-treptow.de`
   umleiten, sonst sieht Google eine veraltete Kopie der Seite.
3. Google Search Console: Sitemap `https://www.fc-treptow.de/sitemap-index.xml` einreichen und nach
   etwa einer Woche unter „Nicht gefunden (404)“ prüfen, welche alten Adressen noch aufgerufen
   werden. Fehlende Weiterleitungen in `vercel.json` ergänzen (Vercel unterscheidet Groß- und
   Kleinschreibung).

Laufend:

- Fanshop-Auswahl (Preise, Artikel) alle paar Monate mit dem Shop abgleichen (Stand September 2026).

Erledigt:

- Livegang auf www.fc-treptow.de (15.11.2026): `SITE_URL` gesetzt, `fc-treptow.de` und
  `fct-website-refresh.vercel.app` leiten auf www um, CMS läuft unter www.fc-treptow.de/admin.
- Redaktion bei DecapBridge eingeladen.
- Vercel mit dem GitHub-Repository verbunden.
- Instagram: offizielles Konto ist **@fc.treptow** (https://www.instagram.com/fc.treptow/), so in
  `src/data/club.ts` hinterlegt. @fctreptow ist nicht das Vereinskonto.
- Die drei News-Beiträge der alten Seite (Vorstandswahl 2025, Gedenkturnier 2025, 30 Jahre 2024)
  sind übernommen. Neue Beiträge kommen über das CMS.

## Bekannte Einschränkungen

- Ergebnisse kommen nicht von fussball.de, sondern aus dem CMS (`src/content/ergebnisse`).
  fussball.de schützt die Tore absichtlich gegen automatisches Auslesen; diesen Schutz zu
  umgehen verbieten die DFB-Nutzungsbedingungen (§5). Deshalb bitte auch künftig nicht
  automatisieren, ohne vorher beim BFV bzw. DFB-Medien nachzufragen.
- Die Spiele (ohne Tore) legt `.github/workflows/sync-results.yml` täglich gegen 6 Uhr aus dem
  Spielplan an und speichert direkt auf `main`. Das Skript `scripts/sync-results.mjs` ändert nie
  einen Eintrag mit Toren, löscht nichts und bricht bei Fehlern oder mehr als 12 Änderungen ab,
  ohne zu speichern. Probelauf: in GitHub unter Actions › „Spiele für Ergebnisse anlegen“ ›
  Run workflow mit „Nur anzeigen“.
- Kein Dark Mode, bewusst.
