'use client';

import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { color, font, motion as m } from '../app/tokens';
import { Container, MonoLabel, SectionHeader } from './primitives';
import Reveal from './Reveal';

const Wrap = styled.section`
  padding-block: clamp(6rem, 12vw, 11rem);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: clamp(2.5rem, 6vw, 5.5rem);
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Channels = styled.div`
  border-top: 1px solid ${color.line};
`;

const channelStyles = `
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 1.1rem 0;
  border-bottom: 1px solid ${color.lineSoft};
  transition: padding ${m.fast} ${m.ease};

  &:hover {
    padding-left: 6px;
    span { color: ${color.bone}; }
  }

  span {
    font-size: 0.9375rem;
    color: ${color.boneDim};
    transition: color ${m.fast} ${m.ease};
    text-align: right;
    word-break: break-word;
  }
`;

const Channel = styled.a`${channelStyles}`;
const ChannelStatic = styled.div`${channelStyles}`;

const Note = styled.p`
  margin-top: 2rem;
  max-width: 34ch;
  font-size: 0.9375rem;
  line-height: 1.7;
  color: ${color.boneFaint};
`;

const Form = styled.form`
  display: grid;
  gap: 1.75rem;
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.75rem;

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
  }
`;

const Field = styled.div``;

const Label = styled.label`
  display: block;
  margin-bottom: 0.55rem;
  font-family: ${font.mono};
  font-size: 0.625rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${color.boneFaint};
`;

const control = `
  width: 100%;
  padding: 0.7rem 0;
  background: transparent;
  border: 0;
  border-bottom: 1px solid ${color.line};
  border-radius: 0;
  color: ${color.bone};
  font-family: ${font.body};
  font-size: 1rem;
  line-height: 1.5;
  transition: border-color ${m.fast} ${m.ease};

  &::placeholder {
    color: ${color.boneFaint};
    opacity: 0.7;
  }

  &:focus {
    outline: none;
    border-bottom-color: ${color.oxide};
  }
`;

const Input = styled.input`${control}`;
const Area = styled.textarea`${control}
  min-height: 116px;
  resize: vertical;
`;

const Submit = styled(motion.button)`
  justify-self: start;
  padding: 0.9rem 1.6rem;
  background: ${color.bone};
  color: ${color.ink};
  font-family: ${font.mono};
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  border-radius: 2px;
  cursor: pointer;
  transition: background ${m.fast} ${m.ease};

  &:hover:not(:disabled) {
    background: #FFFFFF;
  }

  &:disabled {
    opacity: 0.5;
    cursor: progress;
  }
`;

const Status = styled.p<{ $ok: boolean }>`
  font-family: ${font.mono};
  font-size: 0.75rem;
  letter-spacing: 0.04em;
  color: ${(p) => (p.$ok ? color.sage : '#D08A72')};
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
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      setStatus('ok');
      setMsg('Sent — I will reply within a day or two.');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('err');
      setMsg(err instanceof Error ? err.message : 'Could not send. Please email me directly.');
    }
  };

  return (
    <Wrap id="contact">
      <Container>
        <SectionHeader
          index="05"
          label="Contact"
          title={"Let's talk."}
          lede="Freelance work, a full-time role, or a question about something above — all welcome."
        />

        <Grid>
          <Reveal>
            <Channels>
              {[
                ['Email', 'sarithasaran875@gmail.com', 'mailto:sarithasaran875@gmail.com'],
                ['Phone', '+91 91506 89857', 'tel:+919150689857'],
                ['Based in', 'Coimbatore, Tamil Nadu', null],
                ['Status', 'Open to freelance & full-time', null],
              ].map(([label, value, href]) =>
                href ? (
                  <Channel key={label} href={href}>
                    <MonoLabel>{label}</MonoLabel>
                    <span>{value}</span>
                  </Channel>
                ) : (
                  <ChannelStatic key={label}>
                    <MonoLabel>{label}</MonoLabel>
                    <span>{value}</span>
                  </ChannelStatic>
                )
              )}
            </Channels>
            <Note>
              I read everything that comes through here. If it is a good fit I will say so
              quickly; if it is not, I will still tell you.
            </Note>
          </Reveal>

          <Reveal delay={0.08}>
            <Form onSubmit={submit} noValidate={false}>
              <Row>
                <Field>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    required
                  />
                </Field>
                <Field>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    required
                  />
                </Field>
              </Row>

              <Field>
                <Label htmlFor="message">Message</Label>
                <Area
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="What are you building?"
                  required
                />
              </Field>

              <Submit
                type="submit"
                disabled={status === 'sending'}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.985 }}
              >
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </Submit>

              {msg && <Status $ok={status === 'ok'}>{msg}</Status>}
            </Form>
          </Reveal>
        </Grid>
      </Container>
    </Wrap>
  );
};

export default Contact;