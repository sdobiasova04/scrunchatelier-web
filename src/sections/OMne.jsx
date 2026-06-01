import React from 'react';
import { SA, Eyebrow, Photo } from '../components/primitives';

const WRAP = { maxWidth: 1200, margin: '0 auto', padding: '0 40px' };

export default function OMne() {
  const photo = <Photo g={['#EDD8DC', '#C9A9A9']} label="muted · vintage tint" style={{ height: 560 }} radius={12} />;
  const text = (
    <div style={{ maxWidth: 480 }}>
      <Eyebrow>Za ateliérom</Eyebrow>
      <h1 style={{ fontFamily: SA.serif, fontWeight: 400, fontSize: 'clamp(38px, 5vw, 50px)', color: SA.brown900,
        margin: '14px 0 0', lineHeight: 1.12 }}>O mne</h1>
      {/* decorative thin rose line */}
      <div style={{ width: 64, height: 1, background: 'var(--accent)', margin: '24px 0 28px', opacity: 0.7 }} />
      <p style={{ fontFamily: SA.sans, fontWeight: 300, fontSize: 17, lineHeight: 1.85, color: SA.brown600, margin: '0 0 20px' }}>
        Volám sa Sára a Scrunch Atelier vznikol pri jednom tichom večeri — s klbkom bavlny, háčikom a chuťou vytvoriť niečo vlastnými rukami. To, čo začalo ako darček pre kamarátky, sa pomaly zmenilo na malú zbierku jemne ladených scrunchies.
      </p>
      <p style={{ fontFamily: SA.sans, fontWeight: 300, fontSize: 17, lineHeight: 1.85, color: SA.brown600, margin: '0 0 20px' }}>
        Pracujem v malých sériách, vyberám prírodné materiály a nikam sa neponáhľam. Každý kúsok háčkujem osobne, takže žiadne dva nie sú celkom rovnaké — a práve to mám na ručnej práci najradšej.
      </p>
      <p style={{ fontFamily: SA.serif, fontStyle: 'italic', fontSize: 22, lineHeight: 1.5, color: 'var(--accent)', margin: '8px 0 0' }}>
        „Dúfam, že kúsok tej starostlivosti sa s každým očkom dostane aj k vám.“
      </p>
    </div>
  );
  return (
    <div id="omne" style={{ ...WRAP, padding: '80px 40px 96px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }} className="sa-split">
        {photo}{text}
      </div>
    </div>
  );
}
