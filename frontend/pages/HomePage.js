import React from 'https://esm.sh/react@18';
import TourCard from '../components/TourCard.js';
import EnquiryForm from '../components/EnquiryForm.js';

export default function HomePage({ packages, apiUrl }) {
  return React.createElement('main', null,
    React.createElement('section', { className: 'hero' },
      React.createElement('div', { className: 'container hero-grid' },
        React.createElement('div', null,
          React.createElement('h1', null, 'Travel Better with KHAN Tours & Travels'),
          React.createElement('p', null, 'South India tours, local Mysore sightseeing, all India packages, one-way trips, and taxi plans.'),
          React.createElement('a', { href: '#/contact', className: 'btn' }, 'Enquiry Now')
        ),
        React.createElement(EnquiryForm, { packages, apiUrl })
      )
    ),
    React.createElement('section', { className: 'container section' },
      React.createElement('h2', null, 'Featured Packages'),
      React.createElement('div', { className: 'grid' }, ...packages.map((pkg) => React.createElement(TourCard, { key: pkg.slug, pkg })))
    )
  );
}
