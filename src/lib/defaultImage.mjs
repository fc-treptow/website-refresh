// Standard-Vorschaubilder für geteilte Links, wenn eine Seite kein eigenes Foto hat.
// Beide Dateien liegen fest im Repository (1200 × 630). Zum Austauschen einfach die Datei
// ersetzen. Wird von Base.astro und scripts/gen-og.mjs genutzt.

/** Startseite und alle Seiten ohne eigenes Bild: Wappen und Vereinsname */
export const defaultImage = '/images/vorschau-standard.png';

/** News-Übersicht und News-Beiträge ohne Foto */
export const defaultNewsImage = '/images/vorschau-news.png';
