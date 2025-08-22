export default function Page() {
  return (
    <div>
      <h1 style={{ fontSize: 32, marginBottom: 8 }}>Reviews. Social. Leads. SEO.</h1>
      <p style={{ opacity: 0.8, maxWidth: 640 }}>
        A no-drama growth stack for local businesses. Capture leads, earn 5★ reviews, auto-post social, and ship weekly reports.
      </p>
      <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
        <a href="/pricing" style={{ padding: '10px 14px', border: '1px solid #000', textDecoration: 'none' }}>Pricing</a>
        <a href="/contact" style={{ padding: '10px 14px', background: '#111', color: '#fff', textDecoration: 'none' }}>Get a demo</a>
      </div>
    </div>
  );
}
