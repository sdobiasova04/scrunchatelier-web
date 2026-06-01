import React from 'react';
import { SA, Icon } from './primitives';
import Wordmark from './Wordmark';
import { NAV_LINKS } from '../data';

export default function Footer() {
  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer style={{ background: SA.beige, borderTop: `1px solid ${SA.palerose}`, padding: '64px 40px 36px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid',
        gridTemplateColumns: 'minmax(240px, 1.6fr) 1fr 1fr', gap: 48, alignItems: 'start' }} className="sa-footer-grid">
        <div>
          <Wordmark size={28} onClick={() => scrollTo('domov')} />
          <p style={{ fontFamily: SA.sans, fontSize: 14, fontWeight: 300, fontStyle: 'italic', color: 'var(--accent)',
            lineHeight: 1.6, marginTop: 12, marginBottom: 0 }}>Ručne háčkované s láskou</p>
          <p style={{ fontFamily: SA.sans, fontSize: 14, fontWeight: 300, color: SA.brown600, lineHeight: 1.7,
            maxWidth: 300, marginTop: 12 }}>
            Ručne háčkované scrunchies, šité pomaly v malých sériách z mäkkej prírodnej bavlny.
          </p>
        </div>

        <div>
          <div style={{ fontFamily: SA.sans, fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase',
            color: SA.brown900, fontWeight: 700, marginBottom: 16 }}>Stránky</div>
          {NAV_LINKS.map(l => (
            <div key={l.id} onClick={() => scrollTo(l.id)} style={{ fontFamily: SA.sans, fontSize: 14, fontWeight: 300,
              color: SA.brown600, marginBottom: 11, cursor: 'pointer' }}>{l.label}</div>
          ))}
        </div>

        <div>
          <div style={{ fontFamily: SA.sans, fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase',
            color: SA.brown900, fontWeight: 700, marginBottom: 16 }}>Kontakt</div>
          <a href="mailto:ahoj@scrunchatelier.sk" style={{ display: 'flex', alignItems: 'center', gap: 10,
            fontFamily: SA.sans, fontSize: 14, fontWeight: 300, color: SA.brown600, marginBottom: 12, textDecoration: 'none' }}>
            <Icon name="mail" size={17} /> ahoj@scrunchatelier.sk
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 10,
            fontFamily: SA.sans, fontSize: 14, fontWeight: 300, color: SA.brown600, marginBottom: 12, textDecoration: 'none' }}>
            Instagram @scrunchatelier
          </a>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: SA.sans, fontSize: 14,
            fontWeight: 300, color: SA.brown600 }}>
            <Icon name="map-pin" size={17} /> Bratislava, Slovensko
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '44px auto 0', paddingTop: 24, borderTop: `1px solid ${SA.palerose}`,
        display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
        fontFamily: SA.sans, fontSize: 12, color: SA.brown600 }}>
        <span>© 2026 Scrunch Atelier</span>
        <span style={{ letterSpacing: '0.08em' }}>Vyrobené ručne, s láskou</span>
      </div>
    </footer>
  );
}
