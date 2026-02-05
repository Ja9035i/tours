# KHAN Tours & Travels

Domain style: **www.khantravels.com**

## Project Structure

/frontend
- components
- pages
- App.js
- main.js
- index.html
- styles.css

/backend
- server.js
- models
- routes
- database
- package.json
- .env.example

/database
- README.md

## Features
- Responsive React frontend
- Home + all package pages + contact page
- Tour cards with price, duration, highlights
- Enquiry form posting to Node.js backend
- WhatsApp/Call action button
- Navbar dropdown and footer contact info
- SEO-friendly meta tags
- Google map embed
- MongoDB storage for enquiries

## Run

### Frontend
```bash
cd frontend
python3 -m http.server 4173
```

### Backend
```bash
cd backend
npm install
cp .env.example .env
npm start
```
