import React from 'react';
import { SA, Photo } from './primitives';

export default function ScrunchieCard({ p, shape = 'square', showTags = true }) {
  const [h, setH] = React.useState(false);
  const ratio = shape === 'portrait' ? '4 / 5' : '1 / 1';
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ background: SA.cream, border: `1px solid ${SA.palerose}`, borderRadius: 12, overflow: 'hidden',
        cursor: 'pointer', transition: 'box-shadow 280ms var(--ease), transform 280ms var(--ease)',
        boxShadow: h ? '0 6px 24px rgba(61,40,40,0.07)' : 'none', transform: h ? 'translateY(-3px)' : 'none' }}>
      <div style={{ position: 'relative' }}>
        <Photo g={p.g} style={{ aspectRatio: ratio, width: '100%' }} radius={0} usePlaceholder />
        <span style={{ position: 'absolute', inset: 0, background: SA.brown900,
          opacity: h ? 0.06 : 0, transition: 'opacity 280ms' }} />
        {showTags && p.tag && (
          <span style={{ position: 'absolute', top: 14, left: 14, background: SA.cream, color: SA.brown900,
            fontFamily: SA.sans, fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
            padding: '6px 12px', borderRadius: 999 }}>{p.tag}</span>
        )}
      </div>
      <div style={{ padding: '20px 22px 24px' }}>
        <h3 style={{ fontFamily: SA.serif, fontWeight: 600, fontSize: 23, color: SA.brown900, margin: '0 0 6px' }}>{p.name}</h3>
        <p style={{ fontFamily: SA.sans, fontSize: 13.5, fontWeight: 300, color: SA.brown600, lineHeight: 1.6, margin: 0 }}>{p.desc}</p>
      </div>
    </div>
  );
}
