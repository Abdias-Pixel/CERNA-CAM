import { NextResponse } from 'next/server';
import { sendEmail } from '@/lib/email';

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Corps de requête invalide' }, { status: 400 });
  }

  const { name, email, subject, message } = body || {};

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: 'Le nom, l\u2019email et le message sont requis.' },
      { status: 400 }
    );
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return NextResponse.json({ error: 'Adresse email invalide.' }, { status: 400 });
  }

  try {
    const result = await sendEmail({
      subject: subject ? `[Contact CERNA] ${subject}` : `[Contact CERNA] Nouveau message de ${name}`,
      replyTo: email,
      html: `
        <h2>Nouveau message de contact</h2>
        <p><b>Nom :</b> ${escapeHtml(name)}</p>
        <p><b>Email :</b> ${escapeHtml(email)}</p>
        <p><b>Sujet :</b> ${escapeHtml(subject || '—')}</p>
        <p><b>Message :</b><br/>${escapeHtml(message).replace(/\n/g, '<br/>')}</p>
      `,
    });

    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    console.error('Erreur envoi email contact:', err);
    return NextResponse.json(
      { error: 'Échec de l\u2019envoi. Réessayez plus tard.' },
      { status: 500 }
    );
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
