// Vercel Cron (vercel.json, montags): fasst die blockierten Probetraining-Anfragen der Woche
// zusammen und schickt sie an webmaster@. Der Bericht kommt auch, wenn nichts blockiert wurde;
// bleibt er aus, stimmt etwas nicht. Die Anfragen liegen bis dahin im Postfach noreply@ und
// wandern erst nach erfolgreichem Versand in den Papierkorb (Google leert ihn nach 30 Tagen).
//
// Umgebungsvariablen in Vercel:
//   CRON_SECRET          Pflicht, Vercel schickt es bei jedem Cron-Aufruf mit
//   SMTP_USER, SMTP_PASS wie in api/probetraining.mjs; dasselbe App-Passwort gilt auch für IMAP
//   REPORT_TO            optional, Standard webmaster@fc-treptow.de
//   IMAP_HOST            optional, Standard imap.gmail.com
import { ImapFlow } from 'imapflow';
import { HELD_SUBJECT, parseHeld, reportMail } from '../src/lib/heldRequests.mjs';
import { mailUser, transport } from '../src/lib/mailer.mjs';

const json = (body, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

async function readText(client, uid) {
  const { content } = await client.download(String(uid), '1', { uid: true });
  const chunks = [];
  for await (const c of content) chunks.push(c);
  return Buffer.concat(chunks).toString('utf8');
}

export async function GET(request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) return json({ error: 'unauthorized' }, 401);

  const user = mailUser();
  let client;
  try {
    const mailer = transport();
    client = new ImapFlow({
      host: process.env.IMAP_HOST || 'imap.gmail.com',
      port: Number(process.env.IMAP_PORT) || 993,
      secure: process.env.IMAP_PORT ? process.env.IMAP_PORT === '993' : true,
      auth: { user, pass: (process.env.SMTP_PASS ?? '').replace(/\s/g, '') },
      logger: false,
    });
    client.on('error', () => {}); // Fehler kommen über die Aufrufe unten an
    await client.connect();
    const folders = await client.list();
    const trash = folders.find((f) => f.specialUse === '\\Trash')?.path;
    if (!trash) throw new Error('Papierkorb in noreply@ nicht gefunden');

    const lock = await client.getMailboxLock('INBOX');
    try {
      const uids = (await client.search({ subject: HELD_SUBJECT, from: user }, { uid: true })) || [];
      const held = [];
      const done = [];
      for (const uid of uids) {
        const h = parseHeld(await readText(client, uid));
        if (h) { held.push(h); done.push(uid); }
      }
      const report = reportMail(held, uids.length - done.length);
      await mailer.sendMail({
        from: { name: 'FC Treptow Website', address: user },
        to: process.env.REPORT_TO || 'webmaster@fc-treptow.de',
        subject: report.subject,
        text: report.text,
      });
      // messageMove meldet Fehler nur über den Rückgabewert. Ohne Prüfung stünden dieselben Anfragen
      // unbemerkt in jedem weiteren Bericht.
      if (done.length && !(await client.messageMove(done.join(','), trash, { uid: true }))) {
        throw new Error('Bericht verschickt, aber Anfragen nicht in den Papierkorb verschoben');
      }
      return json({ ok: true, count: held.length });
    } finally {
      lock.release();
    }
  } catch (err) {
    console.error('auslandsbericht: fehlgeschlagen', err instanceof Error ? err.message : err);
    return json({ error: 'report' }, 500);
  } finally {
    await client?.logout().catch(() => {});
  }
}
