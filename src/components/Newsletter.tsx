import React from 'react';
import './Newsletter.css';

const Newsletter: React.FC = () => {
  return (
    <section className="newsletter-section">
      <div className="container newsletter-container">
        <div className="newsletter-content">
          <h2>Join the Dough Club</h2>
          <p>Sign up to receive our weekly bake menu and special seasonal offers before anyone else.</p>
        </div>
        <form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); alert('Welcome to the Dough Club!'); }}>
          <input type="email" placeholder="Enter your email" required />
          <button type="submit" className="btn btn-primary">Subscribe</button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
