import React from 'react';
import { SA, PageHead } from '../components/primitives';
import ScrunchieCard from '../components/ScrunchieCard';
import { PRODUCTS } from '../data';

const WRAP = { maxWidth: 1200, margin: '0 auto', padding: '0 40px' };

export default function MojeScrunchies() {
  const [filter, setFilter] = React.useState('Všetky');
  const filters = ['Všetky', 'Novinka', 'Obľúbené', 'Limitované'];
  const list = filter === 'Všetky' ? PRODUCTS : PRODUCTS.filter(p => p.tag === filter);
  return (
    <div id="moje" style={{ ...WRAP, padding: '76px 40px 96px' }}>
      <PageHead eyebrow="Kolekcia" title="Moje scrunchies"
        sub="Malá zbierka ručne háčkovaných kúskov v jemných sezónnych tónoch — každý vyrobený s láskou." divider />

      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 10, margin: '40px 0 48px' }}>
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ fontFamily: SA.sans, fontSize: 12, fontWeight: 700,
            letterSpacing: '0.1em', textTransform: 'uppercase', padding: '10px 20px', borderRadius: 999, cursor: 'pointer',
            border: `1px solid ${filter === f ? 'var(--accent)' : SA.palerose}`,
            background: filter === f ? 'var(--accent)' : 'transparent',
            color: filter === f ? '#fff' : SA.brown600, transition: 'all 200ms var(--ease)' }}>{f}</button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }} className="sa-grid-3">
        {list.map(p => <ScrunchieCard key={p.id} p={p} shape="square" showTags />)}
      </div>

      <div style={{ textAlign: 'center', marginTop: 56, fontFamily: SA.sans, fontSize: 14, fontWeight: 300, color: SA.brown600 }}>
        Hľadáte konkrétnu farbu? <a href="mailto:ahoj@scrunchatelier.sk" style={{ color: 'var(--accent)', fontWeight: 400 }}>Napíšte mi</a> — rada uháčkujem na mieru.
      </div>
    </div>
  );
}
