import React from 'https://esm.sh/react@18';

export default function TourCard({ pkg }) {
  return React.createElement('article', { className: 'card' },
    React.createElement('img', { src: pkg.images?.[0], alt: pkg.title, loading: 'lazy' }),
    React.createElement('h3', null, pkg.title),
    React.createElement('p', { className: 'muted' }, `Price: ${pkg.price ? `₹${pkg.price}` : 'Best Price'} • ${pkg.duration}`),
    React.createElement('ul', null, ...(pkg.highlights || []).map((h) => React.createElement('li', { key: h }, h))),
    React.createElement('a', { href: `#/${pkg.slug}`, className: 'btn' }, 'View Details')
  );
}
