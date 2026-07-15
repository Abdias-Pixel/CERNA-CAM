/**
 * Envoie un email via l'API HTTP de Resend (https://resend.com).
 * Si RESEND_API_KEY n'est pas configurée, la fonction journalise la
 * soumission dans la console du serveur au lieu d'échouer — pratique en
 * développement, mais à configurer avant la mise en production.
 */
export async function sendEmail({ subject, html, replyTo }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || 'CERNA <onboarding@resend.dev>';
  const to = process.env.EMAIL_TO || 'contact@cerna-cameroun.org';

  if (!apiKey) {
    console.log('[email non configuré] Aurait envoyé :', { to, subject, html });
    return { delivered: false, reason: 'RESEND_API_KEY manquante — voir .env.example' };
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: replyTo,
      subject,
      html,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Resend API error: ${res.status} ${errText}`);
  }

  return { delivered: true };
}
