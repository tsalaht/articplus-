'use client';
import { useState, type FormEvent } from 'react';

type Props = { audience: string; fields: string[]; consent: string; send: string; ok: string; err: string };

export default function WaitlistForm({ audience, fields, consent, send, ok, err }: Props) {
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle');
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const url = process.env.NEXT_PUBLIC_WAITLIST_URL;
    if (!url) return setState('err');
    setState('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ audience, ...data }) });
      setState(res.ok ? 'ok' : 'err');
    } catch { setState('err'); }
  }
  return (
    <form className="card" onSubmit={submit}>
      {fields.map((f, i) => (
        <input key={f} name={f} aria-label={f} placeholder={f} type={i === 1 ? 'email' : 'text'} required={!/\(/.test(f)} />
      ))}
      <label><input type="checkbox" required /> {consent}</label>
      <button className="button primary" disabled={state === 'sending'}>{send}</button>
      <p role="status">{state === 'ok' ? ok : state === 'err' ? err : ''}</p>
    </form>
  );
}
