import React, { useEffect, useMemo, useState } from 'https://esm.sh/react@18';
import Navbar from './components/Navbar.js';
import Footer from './components/Footer.js';
import HomePage from './pages/HomePage.js';
import PackagePage from './pages/PackagePage.js';
import ContactPage from './pages/ContactPage.js';

const API_URL = 'http://localhost:5000';

const defaultPackages = [
  { slug: 'south-india-tour-packages', title: 'South India Tour Packages', price: 18999, duration: '5 Days', highlights: ['Mysore Palace', 'Madurai Temple', 'Rameswaram'], images: ['https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80'] },
  { slug: 'mysore-city-local-tours', title: 'Mysore City Local Tours', price: 2499, duration: '8 Hours', highlights: ['Mysore Palace', 'Chamundi Hills', 'Zoo'], images: ['https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1200&q=80'] },
  { slug: 'all-india-tour-packages', title: 'All India Tour Packages', price: 39999, duration: '10 Days', highlights: ['Delhi', 'Agra', 'Jaipur'], images: ['https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80'] },
  { slug: 'mysore-to-bangalore-one-way-trips', title: 'Mysore to Bangalore One Way Trips', price: 3499, duration: 'One Way', highlights: ['Door pickup', 'Comfort ride', 'Safe drivers'], images: ['https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1200&q=80'] },
  { slug: 'kerala-wayanad-trips', title: 'Kerala Wayanad Trips', price: 12999, duration: '3 Days', highlights: ['Tea estates', 'Waterfalls', 'Hill viewpoints'], images: ['https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&w=1200&q=80'] },
  { slug: 'coorg-tour-packages', title: 'Coorg Tour Packages', price: 9999, duration: '2 Days', highlights: ['Abbey Falls', 'Raja Seat', 'Coffee estate'], images: ['https://images.unsplash.com/photo-1593691509543-c55fb32f8de5?auto=format&fit=crop&w=1200&q=80'] },
  { slug: 'ooty-tour-packages', title: 'Ooty Tour Packages', price: 11499, duration: '3 Days', highlights: ['Botanical Garden', 'Ooty Lake', 'Scenic train points'], images: ['https://images.unsplash.com/photo-1621451537084-482c73073a0f?auto=format&fit=crop&w=1200&q=80'] },
  { slug: '8-hour-80-km-taxi-package', title: '8 Hour 80 KM Taxi Package', price: 2200, duration: '8 Hours', highlights: ['80 KM included', 'Fuel included', 'Flexible stops'], images: ['https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80'] },
  { slug: '4-hour-40-km-taxi-package', title: '4 Hour 40 KM Taxi Package', price: 1200, duration: '4 Hours', highlights: ['40 KM included', 'City ride', 'Budget friendly'], images: ['https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80'] },
  { slug: 'hotel-resort-and-homestay-booking', title: 'Hotel, Resort and Homestay Booking', price: 0, duration: 'Per Night', highlights: ['Budget hotels', 'Luxury resorts', 'Homestays'], images: ['https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=80'] },
  { slug: 'goa-tour-packages', title: 'Goa Tour Packages', price: 16999, duration: '4 Days', highlights: ['North Goa', 'South Goa', 'Beach stays'], images: ['https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80'] }
];

const routeFromHash = () => window.location.hash.replace('#/', '') || 'home';

export default function App() {
  const [route, setRoute] = useState(routeFromHash());
  const [packages, setPackages] = useState(defaultPackages);

  useEffect(() => {
    const onHashChange = () => setRoute(routeFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    fetch(`${API_URL}/api/packages`)
      .then((r) => r.json())
      .then((d) => {
        if (d.success && d.packages.length > 0) setPackages(d.packages);
      })
      .catch(() => {});
  }, []);

  const selectedPackage = useMemo(() => packages.find((p) => p.slug === route), [packages, route]);

  let content = React.createElement(HomePage, { packages, apiUrl: API_URL });
  if (route === 'contact') content = React.createElement(ContactPage, { packages, apiUrl: API_URL });
  if (selectedPackage) content = React.createElement(PackagePage, { pack: selectedPackage });

  return React.createElement(
    React.Fragment,
    null,
    React.createElement(Navbar, { packages }),
    content,
    React.createElement(Footer)
  );
}
