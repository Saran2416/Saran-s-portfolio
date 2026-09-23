'use client';

import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import TiltCard from './TiltCard';
import SectionHeading from './SectionHeading';

const Wrap = styled.section`
  padding: 6rem 2rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  perspective: 1400px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.6rem;
  max-width: 1120px;
  width: 100%;
  @media (max-width: 900px) { grid-template-columns: 1fr; }
`;

const cardStyles = `
  border-radius: 22px;
  padding: 2.2rem;
  height: 100%;
  transform-style: preserve-3d;
  background: linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03));
  border: 1px solid rgba(255,255,255,0.14);
  backdrop-filter: blur(24px);
  box-shadow: 0 28px 70px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.22);
`;

const Card = styled.div`
  ${cardStyles}
`;

const FormCard = styled.form`
  ${cardStyles}
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.16);
  background: rgba(0,0,0,0.3);
  color: #fff;
  transform: translateZ(18px);
  &:focus { outline: none; border-color: #00d4ff; box-shadow: 0 0 0 3px rgba(0,212,255,0.2), 0 0 24px rgba(0,212,255,0.25); }
`;

const Area = styled.textarea`
  width: 100%;
  padding: 1rem;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.16);
  background: rgba(0,0,0,0.3);
  color: #fff;
  min-height: 130px;
  transform: translateZ(18px);
  &:focus { outline: none; border-color: #00d4ff; box-shadow: 0 0 0 3px rgba(0,212,255,0.2); }
`;

const Send = styled(motion.button)`
  width: 100%;
  padding: 1rem;
  margin-top: 0.6rem;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.4);
  font-weight: 900;
  font-size: 1rem;
  color: #001318;
  background: linear-gradient(135deg, #38bdf8, #2dd4bf);
  box-shadow: 0 14px 36px rgba(0,212,255,0.4), inset 0 1px 0 #fff;
  cursor: pointer;
  transform: translateZ(30px);
`;

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle');
  const [msg, setMsg] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setMsg('');
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || 'Failed');
      setStatus('ok');
      setMsg('Message launched into orbit — I’ll reply soon!');
      setForm({ name: '', email: '', message: '' });
    } catch (err: unknown) {
      setStatus('err');
      setMsg(err instanceof Error ? err.message : 'Something broke in hyperspace.');
    }
  };

  return (
    <Wrap id="contact">
      <SectionHeading eyebrow="06 • Contact" title="Open a wormhole" sub="3D glass form — messages land straight in my inbox." />
      <Grid>
        <TiltCard max={8}>
          <FormCard onSubmit={submit}>
            {msg && <div style={{ padding: '0.9rem', borderRadius: 12, marginBottom: '1rem', background: status === 'ok' ? 'rgba(0,255,150,0.12)' : 'rgba(255,80,80,0.12)', border: `1px solid ${status === 'ok' ? 'rgba(0,255,150,0.4)' : 'rgba(255,80,80,0.4)'}` }}>{msg}</div>}
            <label style={{ fontSize: '0.85rem', opacity: 0.8 }}>NAME</label>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nova Star" required />
            <div style={{ height: 14 }} />
            <label style={{ fontSize: '0.85rem', opacity: 0.8 }}>EMAIL</label>
            <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@galaxy.com" required />
            <div style={{ height: 14 }} />
            <label style={{ fontSize: '0.85rem', opacity: 0.8 }}>MESSAGE</label>
            <Area value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Let's build something dimensional..." required />
            <Send whileHover={{ y: -3, scale: 1.01 }} whileTap={{ scale: 0.98 }} disabled={status === 'sending'}>
              {status === 'sending' ? 'Transmitting…' : '🚀 Transmit Message'}
            </Send>
          </FormCard>
        </TiltCard>
        <TiltCard max={10}>
          <Card>
            <h3 style={{ marginTop: 0, fontSize: '1.5rem', transform: 'translateZ(28px)' }}>Let&apos;s connect across dimensions</h3>
            {[
              ['📧', 'Email', 'sarithasaran875@gmail.com'],
              ['📱', 'Phone', '+91 9150689857'],
              ['📍', 'Base', 'Coimbatore, Tamil Nadu'],
              ['💼', 'Status', 'Open to freelance • full-time'],
            ].map(([i, l, v]) => (
              <div key={l} style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '0.9rem', marginTop: '0.8rem', borderRadius: 14, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)', transform: 'translateZ(20px)' }}>
                <span style={{ fontSize: '1.4rem' }}>{i}</span>
                <div><div style={{ fontWeight: 800 }}>{l}</div><div style={{ color: 'rgba(255,255,255,0.65)' }}>{v}</div></div>
              </div>
            ))}
            <a href="/admin/messages" style={{ display: 'block', marginTop: '1rem', textAlign: 'center', padding: '0.8rem', borderRadius: 12, border: '1px solid rgba(0,212,255,0.35)', color: '#67e8f9' }}>Admin inbox →</a>
          </Card>
        </TiltCard>
      </Grid>
    </Wrap>
  );
};

export default Contact;
