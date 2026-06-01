import React from 'react';
import { Mail, MapPin, ArrowRight, ChevronLeft, Menu, X } from 'lucide-react';

export const SA = {
  beige: '#F5F0E8', cream: '#FBF5F0', rose: '#D4909A', roseDeep: '#C27C87',
  blush: '#E8C0C8', brown900: '#3D2828', brown600: '#7A5C5C', iconBrown: '#5C3D3D',
  palerose: '#EDD8DC', white: '#FFFFFF',
  serif: "'Cormorant Garamond', Georgia, serif",
  sans: "'Lato', sans-serif",
};

export function Button({ children, variant = 'primary', onClick, full, style }) {
  const [h, setH] = React.useState(false);
  const base = {
    fontFamily: SA.sans, fontWeight: 700, fontSize: 13, letterSpacing: '0.1em',
    textTransform: 'uppercase', padding: '15px 34px', borderRadius: 8, cursor: 'pointer',
    border: '1px solid transparent', transition: 'all 240ms cubic-bezier(0.33,0,0.2,1)',
    width: full ? '100%' : 'auto', ...style,
  };
  const variants = {
    primary: { background: h ? 'var(--accent-hover)' : 'var(--accent)', color: '#fff' },
    secondary: { background: h ? SA.brown900 : 'transparent', color: h ? '#fff' : SA.brown900, borderColor: SA.brown900 },
    soft: { background: h ? SA.blush : 'transparent', color: SA.brown900, borderColor: SA.palerose },
  };
  return <button style={{ ...base, ...variants[variant] }} onClick={onClick}
    onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}>{children}</button>;
}

export function Eyebrow({ children, style }) {
  return <div style={{ fontFamily: SA.sans, fontWeight: 400, fontSize: 13, letterSpacing: '0.12em',
    textTransform: 'uppercase', color: 'var(--accent)', ...style }}>{children}</div>;
}

export function Divider({ motif, style }) {
  if (motif) return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, ...style }}>
      <div style={{ flex: 1, height: 1, background: SA.palerose }} />
      <div style={{ color: 'var(--accent)', fontSize: 18 }}>&#10047;</div>
      <div style={{ flex: 1, height: 1, background: SA.palerose }} />
    </div>
  );
  return <div style={{ height: 1, background: SA.palerose, ...style }} />;
}

export function Photo({ g, label, style, radius = 8, labelStyle, usePlaceholder = false }) {
  if (usePlaceholder) {
    return (
      <div style={{ borderRadius: radius, overflow: 'hidden', ...style }}>
        <img 
          src={`https://placehold.co/600x600/${g[0].replace('#', '')}/${g[1].replace('#', '')}?text=Scrunchie`}
          alt="Scrunchie"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>
    );
  }
  return (
    <div style={{ background: `linear-gradient(135deg, ${g[0]}, ${g[1]})`, borderRadius: radius,
      display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-start', position: 'relative',
      overflow: 'hidden', ...style }}>
      {label && (
        <span style={{ fontFamily: SA.sans, fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase',
          color: '#fff', background: 'rgba(61,40,40,0.32)', backdropFilter: 'blur(2px)',
          padding: '5px 11px', borderRadius: 999, margin: 14, ...labelStyle }}>{label}</span>
      )}
    </div>
  );
}

export function Icon({ name, size = 20, color = SA.iconBrown, strokeWidth = 1.5 }) {
  const icons = {
    mail: Mail,
    'map-pin': MapPin,
    'arrow-right': ArrowRight,
    'chevron-left': ChevronLeft,
    menu: Menu,
    x: X,
  };
  const IconComponent = icons[name];
  if (!IconComponent) return null;
  return <IconComponent size={size} color={color} strokeWidth={strokeWidth} />;
}

export function PageHead({ eyebrow, title, sub, divider }) {
  return (
    <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto' }}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h1 style={{ fontFamily: SA.serif, fontWeight: 400, fontSize: 'clamp(34px, 5vw, 50px)',
        color: SA.brown900, margin: eyebrow ? '14px 0 0' : '0', lineHeight: 1.12 }}>{title}</h1>
      {sub && <p style={{ fontFamily: SA.sans, fontWeight: 300, fontSize: 17, lineHeight: 1.75,
        color: SA.brown600, margin: '18px auto 0', maxWidth: 560 }}>{sub}</p>}
      {divider && <div style={{ width: 64, height: 1, background: 'var(--accent)', margin: '28px auto 0', opacity: 0.7 }} />}
    </div>
  );
}
