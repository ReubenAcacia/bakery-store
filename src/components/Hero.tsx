import React from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-subtitle">Handcrafted with Love</span>
          <h1>Artisanal Breads & Sweet Treats Delivered to Your Door</h1>
          <p>Experience the warmth of home-baked goodness. From crusty sourdough to delicate pastries, we bring the bakery to you.</p>
          <div className="hero-btns">
            <a href="#menu" className="btn btn-primary">View Our Menu</a>
            <a href="#order" className="btn btn-outline" style={{ color: 'white', borderColor: 'white' }}>How to Order</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
