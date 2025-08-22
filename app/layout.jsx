export const metadata = { title: "Buttanga — Marketing", description: "SaaS for reviews, social, leads, SEO." };
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui,sans-serif', margin: 0 }}>
        <header style={{ padding: '16px 24px', borderBottom: '1px solid #eee' }}>
          <b>Buttanga</b> — turn reviews into revenue
        </header>
        <main style={{ padding: 24 }}>{children}</main>
        <footer style={{ padding: 24, borderTop: '1px solid #eee', marginTop: 48 }}>© 2025 Buttanga</footer>
      </body>
    </html>
  );
}
