import React from 'react';
import { SA, Photo, Icon } from './primitives';

export default function BlogCard({ a, onOpen }) {
  const [h, setH] = React.useState(false);
  return (
    <article onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} onClick={() => onOpen && onOpen(a)}
      style={{ background: SA.cream, border: `1px solid ${SA.palerose}`, borderRadius: 12, overflow: 'hidden',
        cursor: 'pointer', display: 'flex', flexDirection: 'column',
        transition: 'box-shadow 280ms var(--ease), transform 280ms var(--ease)',
        boxShadow: h ? '0 6px 24px rgba(61,40,40,0.07)' : 'none', transform: h ? 'translateY(-3px)' : 'none' }}>
      <Photo g={a.g} label="warm · soft light" style={{ height: 200, width: '100%' }} radius={0} />
      <div style={{ padding: '22px 24px 26px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ fontFamily: SA.sans, fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase',
          color: 'var(--accent)', marginBottom: 12 }}>{a.date} · {a.cat}</div>
        <h3 style={{ fontFamily: SA.serif, fontWeight: 600, fontSize: 24, color: SA.brown900, margin: '0 0 10px', lineHeight: 1.22 }}>{a.title}</h3>
        <p style={{ fontFamily: SA.sans, fontSize: 14, fontWeight: 300, color: SA.brown600, lineHeight: 1.65, margin: '0 0 18px', flex: 1 }}>{a.excerpt}</p>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontFamily: SA.sans, fontSize: 12,
          fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
          color: 'var(--accent)', transform: h ? 'translateX(3px)' : 'none', transition: 'transform 240ms var(--ease)' }}>
          Čítaj viac <Icon name="arrow-right" size={15} color={SA.rose} />
        </span>
      </div>
    </article>
  );
}
