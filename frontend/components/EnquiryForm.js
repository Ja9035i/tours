import React, { useState } from 'https://esm.sh/react@18';

export default function EnquiryForm({ packages, apiUrl }) {
  const [status, setStatus] = useState('');

  async function onSubmit(event) {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries());
    const response = await fetch(`${apiUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    setStatus(data.message || 'Submitted');
    if (response.ok) event.currentTarget.reset();
  }

  return React.createElement('form', { className: 'form', onSubmit },
    React.createElement('h3', null, 'Enquiry Form'),
    React.createElement('input', { name: 'name', placeholder: 'Name', required: true }),
    React.createElement('input', { name: 'phone', placeholder: 'Phone', required: true }),
    React.createElement('input', { name: 'email', type: 'email', placeholder: 'Email' }),
    React.createElement('select', { name: 'tourType', required: true },
      React.createElement('option', { value: '' }, 'Select package'),
      ...packages.map((pkg) => React.createElement('option', { key: pkg.slug, value: pkg.title }, pkg.title))
    ),
    React.createElement('input', { name: 'travelDate', type: 'date' }),
    React.createElement('textarea', { name: 'message', placeholder: 'Your travel plan...' }),
    React.createElement('button', { type: 'submit', className: 'btn' }, 'Send Enquiry'),
    status ? React.createElement('p', { className: 'muted' }, status) : null
  );
}
