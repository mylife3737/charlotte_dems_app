import React from 'react';
import './App.css';

const events = [
  { id: 1, title: 'Monthly Party Meeting', date: 'April 15, 2026', location: 'Charlotte County Library' },
  { id: 2, title: 'Volunteer Kickoff', date: 'April 22, 2026', location: 'Port Charlotte Community Center' },
  { id: 3, title: 'Voter Registration Drive', date: 'May 3, 2026', location: 'Punta Gorda Farmers Market' },
];

function App() {
  return (
    <div className="app">

      {/* Header */}
      <header className="header">
        <h1>Charlotte County Democrats</h1>
        <p>Action Center</p>
      </header>

      {/* Hero */}
      <section className="hero">
        <h2>Make a Difference Today</h2>
        <p>Join your neighbors in building a stronger Charlotte County.</p>
        <div className="hero-buttons">
          <a href="https://www.mobilize.us" className="btn btn-red">Volunteer Now</a>
          <a href="https://www.vote.org" className="btn btn-outline">Register to Vote</a>
        </div>
      </section>

      {/* Action Grid */}
      <section className="section">
        <h2 className="section-title">Get Involved</h2>
        <div className="grid">
          <div className="card">
            <div className="card-icon">🗳️</div>
            <h3>Voter Info</h3>
            <p>Check your registration and find your polling place.</p>
            <a href="https://www.vote.org" className="btn btn-blue">Learn More</a>
          </div>
          <div className="card">
            <div className="card-icon">🤝</div>
            <h3>Volunteer</h3>
            <p>Sign up to canvass, phone bank, or help at events.</p>
            <a href="https://www.mobilize.us" className="btn btn-blue">Sign Up</a>
          </div>
          <div className="card">
            <div className="card-icon">🏛️</div>
            <h3>Candidates</h3>
            <p>Meet our candidates and learn about their platforms.</p>
            <a href="https://www.charlottecountydemocrats.com" className="btn btn-blue">Meet Them</a>
          </div>
          <div className="card">
            <div className="card-icon">💰</div>
            <h3>Donate</h3>
            <p>Support the party and help fund our campaigns.</p>
            <a href="https://www.charlottecountydemocrats.com" className="btn btn-blue">Donate</a>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="section section-dark">
        <h2 className="section-title">Upcoming Events</h2>
        <div className="events">
          {events.map(event => (
            <div className="event-card" key={event.id}>
              <h3>{event.title}</h3>
              <p>📅 {event.date}</p>
              <p>📍 {event.location}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>Charlotte County Democrats &copy; 2026</p>
        <p>Paid for by the Charlotte County Democratic Party</p>
      </footer>

    </div>
  );
}

export default App;
