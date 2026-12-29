import { NextResponse } from 'next/server';
import { renderFormMail } from '@/lib/form-mail';
import { missingMailMessage, resolveMailSettings, sendMail } from '@/lib/mail';
import { matchesSecret } from '@/lib/secret';
import { client } from '@/sanity/client';
import { imageSrc } from '@/sanity/image';
import { FORM_SETTINGS_QUERY } from '@/sanity/queries';

export const runtime = 'nodejs';

/**
 * Sends one test mail with the published Formulierinstellingen — the "Testmail versturen"
 * button in the studio.
 *
 *   POST /api/test-mail             { "to": "optional@address" }
 *   x-mail-test-secret: <MAIL_TEST_SECRET>
 *
 * The secret keeps this from being an open mail relay; without it set the
 * route refuses everything. The studio runs on another origin, hence CORS.
 * The provider's error goes back verbatim: it is what the editor needs to fix
 * the settings ("Invalid login", "Sender not validated", …).
 */

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'x-mail-test-secret, content-type',
  'Access-Control-Max-Age': '86400',
};

function reply(body: { ok: boolean; message: string }, status = 200) {
  return NextResponse.json(body, { status, headers: CORS });
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}

export async function POST(request: Request) {
  const secret = process.env.MAIL_TEST_SECRET;
  if (!secret) return reply({ ok: false, message: 'MAIL_TEST_SECRET is niet ingesteld op de website.' }, 500);

  const given = request.headers.get('x-mail-test-secret') ?? '';
  if (!given || !matchesSecret(given, secret)) {
    return reply({ ok: false, message: 'Het geheim voor de testmail klopt niet.' }, 401);
  }

  const body = (await request.json().catch(() => ({}))) as { to?: unknown };
  const settings = await client.fetch(FORM_SETTINGS_QUERY, {}, { cache: 'no-store' });
  const { provider, transport, adminEmail, fromEmail, fromName, missing } = resolveMailSettings(settings);

  const to = typeof body.to === 'string' && body.to.trim() ? body.to.trim() : adminEmail;
  if (!to || !/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(to)) {
    return reply({ ok: false, message: 'Geen geldig e-mailadres om naar te versturen.' }, 400);
  }
  if (missing.length || !fromEmail || !transport) {
    return reply({ ok: false, message: missingMailMessage(provider, missing) }, 400);
  }

  const subject = `Testmail (${provider})`;
  const mail = renderFormMail({
    title: subject,
    intro: 'Kun je dit lezen, dan kan de website met deze instellingen mail versturen.',
    answers: [
      { label: 'Provider', value: provider },
      ...(transport.provider === 'smtp'
        ? [{ label: 'Server', value: `${transport.host} (${transport.security})` }]
        : []),
      { label: 'Afzender', value: fromName ? `${fromName} <${fromEmail}>` : fromEmail },
      { label: 'Verstuurd op', value: new Date().toISOString() },
    ],
    branding: {
      logoUrl: imageSrc(settings?.mailLogo, 300),
      logoAlt: fromName,
      primaryColor: settings?.primaryColor,
      textColor: settings?.textColor,
      footer: fromName,
    },
  });

  try {
    await sendMail(transport, { fromEmail, fromName, to: [to], subject, ...mail, attachments: [] });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`test-mail: sending via ${provider} failed: ${message}`);
    return reply({ ok: false, message: `Versturen via ${provider} is mislukt: ${message}` }, 502);
  }

  return reply({ ok: true, message: `Testmail verstuurd naar ${to} via ${provider}.` });
}
