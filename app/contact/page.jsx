'use client';
import { useState } from 'react';

export default function Contact() {
  const [status, setStatus] = useState('');
  async function submit(e) {
    e.preventDefault();
    setStatus('Sending...');
    const form = new FormData(e.currentTarget);
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.get('name'),
        email: form.get('email'),
        message: form.get('message')
      })
    });
    setStatus(res.ok ? 'Sent ✅' : 'Failed ❌');
  }
  return (
    <form onSubmit={submit} style={{ display: 'grid', gap: 12, maxWidth: 420 }}>
      <h1>Contact</h1>
      <input name="name" placeholder="Name" required />
      <input name="email" placeholder="Email" type="email" required />
      <textarea name="message" placeholder="What do you need?" rows={5} required />
      <button type="submit">Send</button>
      <div>{status}</div>
    </form>
  );
}
