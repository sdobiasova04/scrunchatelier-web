import React from 'react';
import { SA, Icon } from './primitives';
import Wordmark from './Wordmark';
import { NAV_LINKS } from '../data';

export default function NavBar() {
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState('domov');

  const scrollTo = (id) => {
    setActive(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setOpen(false);
  };

  return (
    <div style={{ position: 'sticky', top: 0, zIndex: 50, background: SA.beige,
      borderBottom: `1px solid ${SA.palerose}` }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        maxWidth: 1280, margin: '0 auto', padding: '18px 40px' }}>
        <Wordmark onClick={() => scrollTo('domov')} />

        {/* desktop links */}
        <nav className="sa-navlinks" style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          {NAV_LINKS.map(l => (
            <a key={l.id} onClick={() => scrollTo(l.id)} style={{ cursor: 'pointer', fontFamily: SA.sans,
              fontWeight: 700, fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase',
              color: active === l.id ? 'var(--accent)' : SA.brown900, textDecoration: 'none', paddingBottom: 4,
              borderBottom: active === l.id ? '1.5px solid var(--accent)' : '1.5px solid transparent',
              whiteSpace: 'nowrap', transition: 'color 200ms' }}>{l.label}</a>
          ))}
        </nav>

        {/* right: socials (desktop) + burger (mobile) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div className="sa-navsocial" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" style={{ display: 'inline-flex', fontFamily: SA.sans, fontSize: 14, fontWeight: 300, color: SA.brown600 }}>Instagram</a>
            <a href="mailto:ahoj@scrunchatelier.sk" style={{ display: 'inline-flex' }}><Icon name="mail" size={18} /></a>
          </div>
          <span className="sa-burger" onClick={() => setOpen(o => !o)} style={{ display: 'none', cursor: 'pointer' }}>
            <Icon name={open ? 'x' : 'menu'} size={22} />
          </span>
        </div>
      </div>

      {/* mobile dropdown */}
      {open && (
        <div className="sa-mobilemenu" style={{ display: 'none', flexDirection: 'column', padding: '8px 40px 20px',
          borderTop: `1px solid ${SA.palerose}` }}>
          {NAV_LINKS.map(l => (
            <a key={l.id} onClick={() => scrollTo(l.id)} style={{ cursor: 'pointer',
              fontFamily: SA.sans, fontWeight: 700, fontSize: 13, letterSpacing: '0.12em', textTransform: 'uppercase',
              color: active === l.id ? 'var(--accent)' : SA.brown900, padding: '12px 0',
              borderBottom: `1px solid ${SA.palerose}` }}>{l.label}</a>
          ))}
        </div>
      )}
    </div>
  );

  // Add scroll listener to update active section
  React.useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_LINKS.map(l => l.id);
      const scrollPosition = window.scrollY + 100;

      for (const id of sections) {
        const element = document.getElementById(id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActive(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
}
