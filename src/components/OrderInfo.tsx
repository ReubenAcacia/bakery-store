import React from 'react';
import './OrderInfo.css';

const OrderInfo: React.FC = () => {
  return (
    <section id="order" className="order-info-section">
      <div className="container">
        <div className="order-info-grid">
          <div className="order-text">
            <h2>How to Order</h2>
            <p>Ordering from The Flour Garden is simple. We bake to order to ensure you receive the freshest products possible.</p>
            
            <div className="steps">
              <div className="step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>Choose Your Bakes</h3>
                  <p>Browse our weekly menu and select your favorites. Some items have limited availability!</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>Place Your Order</h3>
                  <p>Submit your order by Wednesday evening for Friday morning delivery/pickup.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>Fresh Delivery</h3>
                  <p>We deliver locally on Friday and Saturday mornings. Or, you can collect from our home studio.</p>
                </div>
              </div>
            </div>
            
            <div className="schedule">
              <h3>Bake Schedule</h3>
              <ul>
                <li><strong>Mon-Wed:</strong> Taking Orders</li>
                <li><strong>Thursday:</strong> Prep & Long Fermentation</li>
                <li><strong>Friday:</strong> Baking & Delivery (Local)</li>
                <li><strong>Saturday:</strong> Farmers Market & Collection</li>
              </ul>
            </div>
          </div>
          <div className="order-image">
            <img src="https://images.unsplash.com/photo-1555507036-0162537aa29f?q=80&w=1964&auto=format&fit=crop" alt="Freshly baked bread" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderInfo;
