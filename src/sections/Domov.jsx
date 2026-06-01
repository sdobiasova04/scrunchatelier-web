import React from 'react';
import { SA, Button, Eyebrow, Photo, Divider } from '../components/primitives';
import ScrunchieCard from '../components/ScrunchieCard';
import { PRODUCTS } from '../data';

const WRAP = { maxWidth: 1200, margin: '0 auto', padding: '0 40px' };

export default function Domov() {
  const featured = PRODUCTS.slice(0, 3);

  return (
    <div id="domov">
      {/* Hero centered */}
      <section style={{ position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(135deg, #F5F0E8 0%, #EDD8DC 55%, #E8C0C8 100%)' }}>
        {/* soft light bloom + veil */}
        <div style={{ position: 'absolute', inset: 0,
          background: 'radial-gradient(120% 90% at 50% 0%, rgba(255,255,255,0.6), rgba(255,255,255,0) 60%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(251,245,240,0.34)' }} />
        <div style={{ position: 'absolute', left: 18, top: 18, fontFamily: SA.sans, fontSize: 10,
          letterSpacing: '0.1em', textTransform: 'uppercase', color: '#fff', background: 'rgba(61,40,40,0.28)',
          backdropFilter: 'blur(2px)', padding: '5px 11px', borderRadius: 999, whiteSpace: 'nowrap' }}>warm · soft light</div>

        <div style={{ position: 'relative', maxWidth: 820, margin: '0 auto', padding: '110px 40px 116px',
          textAlign: 'center' }}>
          <div style={{ fontFamily: SA.serif, fontSize: 'clamp(34px, 5vw, 46px)', fontWeight: 600,
            color: SA.brown900, letterSpacing: '0.02em' }}>
            Scrunch <em style={{ color: 'var(--accent)', fontStyle: 'italic', fontWeight: 400 }}>Atelier</em>
          </div>
          <div style={{ width: 56, height: 1, background: 'var(--accent)', margin: '22px auto 26px', opacity: 0.8 }} />
          <h1 style={{ fontFamily: SA.serif, fontWeight: 400, fontStyle: 'italic',
            fontSize: 'clamp(40px, 7vw, 70px)', lineHeight: 1.08, color: SA.brown900, margin: 0 }}>
            Ručne háčkované<br />s láskou
          </h1>
          <p style={{ fontFamily: SA.sans, fontWeight: 300, fontSize: 17, lineHeight: 1.7, color: SA.brown600,
            maxWidth: 460, margin: '26px auto 34px' }}>
            Mäkké bavlnené scrunchies, háčkované jedno očko za druhým — jemný držiak na každý deň.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Button onClick={() => {
              const el = document.getElementById('moje');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}>Pozri moje kúsky</Button>
          </div>
        </div>
      </section>

      {/* welcome — 2 lines, centered */}
      <section style={{ ...WRAP, padding: '76px 40px 12px', textAlign: 'center' }}>
        <div style={{ color: 'var(--accent)', fontSize: 18, marginBottom: 14 }}>&#10047;</div>
        <p style={{ fontFamily: SA.serif, fontWeight: 400, fontSize: 'clamp(22px, 3vw, 28px)', lineHeight: 1.5,
          color: SA.brown900, maxWidth: 720, margin: '0 auto' }}>
          Vitajte v malom ateliéri, kde každá scrunchie vzniká pomaly a s láskou.<br />
          Mäkká bavlna, jemné farby a ručná práca — kúsok po kúsku.
        </p>
      </section>

      {/* featured strip — 3 cards */}
      <section style={{ ...WRAP, padding: '64px 40px 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 44 }}>
          <Eyebrow>Vybrané kúsky</Eyebrow>
          <h2 style={{ fontFamily: SA.serif, fontWeight: 600, fontSize: 'clamp(28px, 4vw, 38px)',
            color: SA.brown900, margin: '12px 0 0' }}>Z mojej kolekcie</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }} className="sa-grid-3">
          {featured.map(p => <ScrunchieCard key={p.id} p={p} shape="square" showTags />)}
        </div>
        <div style={{ textAlign: 'center', marginTop: 44 }}>
          <Button variant="secondary" onClick={() => {
            const el = document.getElementById('moje');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}>Všetky scrunchies</Button>
        </div>
      </section>

      {/* craft band */}
      <section style={{ background: SA.cream, borderTop: `1px solid ${SA.palerose}`,
        borderBottom: `1px solid ${SA.palerose}`, marginTop: 72 }}>
        <div style={{ ...WRAP, padding: '80px 40px', display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: 60, alignItems: 'center' }} className="sa-band">
          <Photo g={['#F5F0E8', '#EDD8DC']} label="airy · generous space" style={{ height: 360 }} radius={12} />
          <div>
            <Eyebrow>Za remeslom</Eyebrow>
            <h2 style={{ fontFamily: SA.serif, fontWeight: 600, fontSize: 'clamp(26px, 3.4vw, 34px)',
              color: SA.brown900, margin: '12px 0 16px', lineHeight: 1.22 }}>Pomaly vyrobené, tak ako má byť</h2>
            <p style={{ fontFamily: SA.sans, fontWeight: 300, fontSize: 16, lineHeight: 1.75, color: SA.brown600, marginBottom: 22 }}>
              Každá scrunchie začína ako klbko prírodnej bavlny a háčkujem ju ručne v mojom malom ateliéri. Žiadne stroje, žiadny zhon — len tichý rytmus a veľa starostlivosti.
            </p>
            <Button variant="secondary" onClick={() => {
              const el = document.getElementById('omne');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}>Spoznajte príbeh</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
