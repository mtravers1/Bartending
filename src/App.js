// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;
// App.jsx — React + Vanilla CSS + Framer Motion bartending website
// To use: place this in src/App.jsx and create src/styles.css (included below)

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./styles.css";

export default function App() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", date: "", guests: 1, notes: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    console.log("Booking data:", form);
  };

  return (
    <div className="site-container">
      {/* NAVIGATION */}
      <nav className="nav-bar">
        <div className="logo">Latoyah Bartending</div>
        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#menu">Menu</a>
          <a href="#contact">Contact</a>
          <button className="btn-primary" onClick={() => setOpen(true)}>Book Now</button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="hero-section">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="hero-text">
          <h1>Premium Bartending For Any Event</h1>
          <p>Book trained bartenders, custom cocktails, and luxury bar setups for private parties, corporate events, and weddings.</p>
          <button className="btn-primary" onClick={() => setOpen(true)}>Book a Bartender</button>
        </motion.div>

        <motion.img
          src="https://images.unsplash.com/photo-1544025162-d76694265947?q=70"
          alt="bartender"
          className="hero-img"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
        />
      </header>

      {/* SERVICES SECTION */}
      <section id="services" className="section services-section">
        <h2>Our Services</h2>
        <div className="services-grid">
          <ServiceCard title="Full Bar Setup" text="We bring the bar, tools, mixers, and garnish." />
          <ServiceCard title="Signature Cocktails" text="Custom crafted cocktail menus for your occasion." />
          <ServiceCard title="Professional Bartenders" text="Friendly, certified, and experienced staff." />
        </div>
      </section>

      {/* MENU SECTION */}
      <section id="menu" className="section menu-section">
        <h2>Sample Cocktail Menu</h2>
        <div className="menu-grid">
          <MenuItem name="Old Fashioned" desc="Bourbon • Bitters • Sugar • Orange" />
          <MenuItem name="Margarita" desc="Tequila • Lime • Triple Sec" />
          <MenuItem name="Espresso Martini" desc="Vodka • Espresso • Kahlua" />
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="footer">
        <p>Contact us: info@barhost.com</p>
        <p>© 2025 BarHost Event Bartending</p>
      </footer>

      {/* BOOKING MODAL */}
      <AnimatePresence>
        {open && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="modal" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}>
              <h2>Book Your Event</h2>
              <form onSubmit={handleSubmit} className="booking-form">
                <input placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                <input type="number" min="1" value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} placeholder="Guests" />
                <textarea placeholder="Additional Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
                <button className="btn-primary" type="submit">Submit Booking</button>
              </form>

              {submitted && <div className="success-msg">Thanks! We'll contact you within 24 hours.</div>}

              <button className="btn-secondary close-btn" onClick={() => setOpen(false)}>Close</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ServiceCard({ title, text }) {
  return (
    <motion.div whileHover={{ scale: 1.05 }} className="service-card">
      <h3>{title}</h3>
      <p>{text}</p>
    </motion.div>
  );
}

function MenuItem({ name, desc }) {
  return (
    <motion.div whileHover={{ x: 8 }} className="menu-item">
      <h4>{name}</h4>
      <p>{desc}</p>
    </motion.div>
  );
}

