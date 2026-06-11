import React from 'react';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    quote: "The sourdough is absolutely incredible. The best crust I've ever had, and it stays fresh for days!",
    author: "Sarah J.",
    location: "Birmingham"
  },
  {
    id: 2,
    quote: "Those cinnamon swirls are life-changing. We order them every Friday morning as a treat for the office.",
    author: "Mark T.",
    location: "Solihull"
  },
  {
    id: 3,
    quote: "I love knowing exactly where my bread comes from. The Flour Garden is a local gem.",
    author: "Emma L.",
    location: "Kings Heath"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="testimonials-section">
      <div className="container">
        <div className="section-title">
          <h2>What Our Neighbors Say</h2>
          <p>Real feedback from our wonderful community of bread lovers.</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div key={t.id} className="testimonial-card">
              <div className="quote-icon">“</div>
              <p className="quote">{t.quote}</p>
              <div className="author">
                <span className="author-name">{t.author}</span>
                <span className="author-location">{t.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
