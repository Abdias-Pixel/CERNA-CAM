import { NextResponse } from 'next/server';
import { sendEmail } from '@/lib/email';

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Corps de requête invalide' }, { status: 400 });
  }

  const { name, email, affiliation, status, interest } = body || {};

  if (!name || !email) {
    return NextResponse.json(
      { error: 'Le nom et l\u2019email sont requis.' },
      { status: 400 }
    );
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return NextResponse.json({ error: 'Adresse email invalide.' }, { status: 400 });
  }

  try {
    const result = await sendEmail({
      subject: `Nouvelle candidature CERNA — ${name}`,
      replyTo: email,
      html: `
        <h2>Nouvelle candidature d'adhésion</h2>
        <p><b>Nom :</b> ${escapeHtml(name)}</p>
        <p><b>Email :</b> ${escapeHtml(email)}</p>
        <p><b>Affiliation :</b> ${escapeHtml(affiliation || '—')}</p>
        <p><b>Statut souhaité :</b> ${escapeHtml(status || '—')}</p>
        <p><b>Domaine d'intérêt :</b><br/>${escapeHtml(interest || '—')}</p>
      `,
    });

    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    console.error('Erreur envoi email adhésion:', err);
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
