import React from 'react';
import { PageHead } from '../components/primitives';
import BlogCard from '../components/BlogCard';
import { JOURNAL } from '../data';

const WRAP = { maxWidth: 1200, margin: '0 auto', padding: '0 40px' };

export default function Blog() {
  return (
    <div id="blog" style={{ ...WRAP, padding: '76px 40px 96px' }}>
      <PageHead eyebrow="Z ateliéru" title="Blog"
        sub="Poznámky o priadzi, farbách a pomalom remesle — drobné okienka do ateliéru." divider />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 28, marginTop: 52 }} className="sa-grid-2">
        {JOURNAL.map(a => <BlogCard key={a.id} a={a} />)}
      </div>
    </div>
  );
}
