import React from 'https://esm.sh/react@18';

export default function Navbar({ packages }) {
  return React.createElement('header', { className: 'navbar' },
    React.createElement('div', { className: 'container nav' },
      React.createElement('a', { href: '#/home', className: 'brand' },
        React.createElement('span', null, 'KHAN Tours & Travels'),
        React.createElement('small', null, 'www.khantravels.com')
      ),
      React.createElement('nav', { className: 'nav-links' },
        React.createElement('a', { href: '#/home' }, 'Home'),
        React.createElement('details', { className: 'dropdown' },
          React.createElement('summary', null, 'Packages'),
          React.createElement('div', { className: 'dropdown-menu' },
            ...packages.map((pkg) => React.createElement('a', { key: pkg.slug, href: `#/${pkg.slug}` }, pkg.title))
          )
        ),
        React.createElement('a', { href: '#/contact' }, 'Contact')
      )
    )
  );
}
