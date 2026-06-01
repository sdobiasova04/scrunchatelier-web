import React from 'react';
import { SA } from './primitives';

export default function Wordmark({ size = 26, onClick }) {
  return (
    <div onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default', fontFamily: SA.serif,
      fontSize: size, fontWeight: 600, color: SA.brown900, letterSpacing: '0.02em', whiteSpace: 'nowrap', lineHeight: 1 }}>
      Scrunch <em style={{ color: 'var(--accent)', fontStyle: 'italic', fontWeight: 400 }}>Atelier</em>
    </div>
  );
}
