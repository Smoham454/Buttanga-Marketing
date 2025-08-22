export async function POST(req) {
  const { name, email, message } = await req.json();
  const hook = process.env.N8N_WEBHOOK_URL;
  if (!hook) {
    return new Response(JSON.stringify({ ok:false, error: "N8N_WEBHOOK_URL not set" }), { status: 500 });
  }
  const r = await fetch(hook, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ source: 'marketing-site', name, email, message, created_at: new Date().toISOString() })
  });
  return new Response(JSON.stringify({ ok: r.ok }), { status: r.ok ? 200 : 500 });
}
