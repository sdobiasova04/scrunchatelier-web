import React from 'react';
import { SA, Eyebrow, Photo, Divider, PageHead } from '../components/primitives';

const WRAP = { maxWidth: 1200, margin: '0 auto', padding: '0 40px' };

export default function OScrunchies() {
  const blocks = [
    { eyebrow: 'Čo je scrunchie', title: 'Jemná alternatíva ku gumičke', g: ['#E8C0C8', '#D4909A'], label: 'warm · soft light',
      body: 'Scrunchie je látková gumička do vlasov — pásik elastiky obšitý mäkkou tkaninou. Na rozdiel od klasických gumičiek netlačí, nezarezáva sa a nevytvára nepekné zlomy. Drží vlasy jemne, takže ich môžete nosiť po celý deň aj cez noc bez stôp.' },
    { eyebrow: 'Trocha histórie', title: 'Návrat milovanej klasiky', g: ['#F5F0E8', '#EDD8DC'], label: 'airy · generous space',
      body: 'Scrunchies sa zrodili v osemdesiatych rokoch a odvtedy sa stali sladkým symbolom retro elegancie. Dnes sa vracajú v jemnejšej, vedomejšej podobe — z prírodných materiálov, v tlmených farbách a často vyrobené ručne, s dôrazom na kvalitu namiesto kvantity.' },
    { eyebrow: 'Prečo ručná práca', title: 'Na detailoch záleží', g: ['#EDD8DC', '#C9A9A9'], label: 'muted · vintage tint',
      body: 'Ručne háčkovaná scrunchie nesie čas a pozornosť, ktorú do nej vložím. Vyberám kvalitnú bavlnu, háčkujem v malých sériách a každý kúsok prejde mojimi rukami. Drobné odchýlky nie sú chybou — sú znakom toho, že vznikol naozaj ručne.' },
  ];
  return (
    <div id="oscr">
      <section style={{ ...WRAP, padding: '76px 40px 8px' }}>
        <PageHead eyebrow="Malý sprievodca" title="O scrunchies"
          sub="Čo to vlastne je, odkiaľ pochádza a prečo má ručná práca zmysel — pár myšlienok z ateliéru." divider />
      </section>

      <section style={{ ...WRAP, padding: '64px 40px 24px', display: 'flex', flexDirection: 'column', gap: 64 }}>
        {blocks.map((b, i) => {
          const flip = i % 2 === 1;
          const img = <Photo g={b.g} label={b.label} style={{ height: 340 }} radius={12} />;
          const copy = (
            <div style={{ maxWidth: 460 }}>
              <Eyebrow>{b.eyebrow}</Eyebrow>
              <h2 style={{ fontFamily: SA.serif, fontWeight: 600, fontSize: 'clamp(26px, 3.4vw, 33px)',
                color: SA.brown900, margin: '12px 0 16px', lineHeight: 1.22 }}>{b.title}</h2>
              <p style={{ fontFamily: SA.sans, fontWeight: 300, fontSize: 16.5, lineHeight: 1.8, color: SA.brown600, margin: 0 }}>{b.body}</p>
            </div>
          );
          return (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }} className="sa-split">
              {flip ? <>{copy}{img}</> : <>{img}{copy}</>}
            </div>
          );
        })}
      </section>

      {/* care note band */}
      <section style={{ background: SA.cream, borderTop: `1px solid ${SA.palerose}`, borderBottom: `1px solid ${SA.palerose}`, marginTop: 56 }}>
        <div style={{ ...WRAP, padding: '64px 40px', textAlign: 'center' }}>
          <Divider motif style={{ maxWidth: 320, margin: '0 auto 28px' }} />
          <p style={{ fontFamily: SA.serif, fontStyle: 'italic', fontWeight: 400, fontSize: 'clamp(22px, 3vw, 28px)',
            lineHeight: 1.5, color: SA.brown900, maxWidth: 660, margin: '0 auto' }}>
            Každý kúsok je jedinečný — drobné odchýlky sú znakom niečoho vyrobeného ručne.
          </p>
        </div>
      </section>
    </div>
  );
}
