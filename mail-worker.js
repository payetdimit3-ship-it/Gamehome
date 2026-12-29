// Cloudflare Email Worker. Variables: SITE (https://tovuti-yako) na SECRET (= MAIL_WEBHOOK_SECRET)
export default { async email(m, env) {
  const r = await fetch(env.SITE + '/api/mail/inbound', { method: 'POST', headers: { 'Content-Type': 'message/rfc822', 'x-mail-secret': env.SECRET, 'x-mail-to': m.to }, body: await new Response(m.raw).arrayBuffer() });
  if (!r.ok) m.setReject('Mailbox unavailable');
} };
