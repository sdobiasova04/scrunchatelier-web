import React from 'react';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Domov from './sections/Domov';
import OMne from './sections/OMne';
import OScrunchies from './sections/OScrunchies';
import MojeScrunchies from './sections/MojeScrunchies';
import Blog from './sections/Blog';

function App() {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />
      <main style={{ flex: 1 }}>
        <Domov />
        <OMne />
        <OScrunchies />
        <MojeScrunchies />
        <Blog />
      </main>
      <Footer />
    </div>
  );
}

export default App;
