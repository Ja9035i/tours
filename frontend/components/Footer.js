import React from 'https://esm.sh/react@18';

export default function Footer() {
  return React.createElement('footer', { className: 'footer' },
    React.createElement('div', { className: 'container footer-row' },
      React.createElement('div', null,
        React.createElement('strong', null, 'KHAN Tours & Travels'),
        React.createElement('p', { className: 'muted' }, '7019795616 / 7353468666')
      ),
      React.createElement('a', {
        className: 'btn',
        href: 'https://wa.me/917019795616?text=Hello%20KHAN%20Tours%20%26%20Travels',
        target: '_blank',
        rel: 'noreferrer'
      }, 'WhatsApp / Call')
    )
  );
}
