import React from 'https://esm.sh/react@18';

export default function PackagePage({ pack }) {
  return React.createElement('section', { className: 'container section' },
    React.createElement('h2', null, pack.title),
    React.createElement('p', { className: 'muted' }, `Duration: ${pack.duration} • Price: ${pack.price ? `₹${pack.price}` : 'Best Price'}`),
    React.createElement('div', { className: 'gallery' }, ...(pack.images || []).map((image) => React.createElement('img', { key: image, src: image, alt: pack.title, loading: 'lazy' }))),
    React.createElement('h3', null, 'Highlights'),
    React.createElement('ul', null, ...(pack.highlights || []).map((item) => React.createElement('li', { key: item }, item))),
    React.createElement('a', { href: '#/contact', className: 'btn' }, 'Book This Tour')
  );
}
