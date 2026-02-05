import React from 'https://esm.sh/react@18';
import EnquiryForm from '../components/EnquiryForm.js';

export default function ContactPage({ packages, apiUrl }) {
  return React.createElement('section', { className: 'container section contact-grid' },
    React.createElement(EnquiryForm, { packages, apiUrl }),
    React.createElement('div', { className: 'card' },
      React.createElement('h3', null, 'Contact & Enquiry'),
      React.createElement('p', null, 'Phone: 7019795616 / 7353468666'),
      React.createElement('iframe', {
        title: 'Mysore map',
        src: 'https://maps.google.com/maps?q=Mysore&t=&z=13&ie=UTF8&iwloc=&output=embed',
        loading: 'lazy'
      })
    )
  );
}
