import React from 'react';
import './ProductMenu.css';

const products = [
  {
    id: 1,
    name: 'Classic Sourdough',
    description: 'Slow-fermented for 24 hours, giving it a perfect tang and a crunchy crust.',
    price: '£5.50',
    image: 'https://images.unsplash.com/photo-1585478259715-876a6a81fc08?q=80&w=2071&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Rosemary & Sea Salt Focaccia',
    description: 'Light, airy, and drizzled with premium olive oil and fresh rosemary.',
    price: '£6.00',
    image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'Cinnamon Swirls',
    description: 'Buttery brioche dough with a rich cinnamon filling and vanilla glaze.',
    price: '£3.50',
    image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 4,
    name: 'Almond Croissants',
    description: 'Double-baked croissants with homemade almond frangipane and flaked almonds.',
    price: '£4.00',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=2052&auto=format&fit=crop'
  },
  {
    id: 5,
    name: 'Dark Chocolate Brownies',
    description: 'Fudgy, rich brownies made with 70% dark chocolate and sea salt.',
    price: '£3.00',
    image: 'https://images.unsplash.com/photo-1461009112044-322721830822?q=80&w=2072&auto=format&fit=crop'
  },
  {
    id: 6,
    name: 'Lemon Drizzle Loaf',
    description: 'Zesty and moist loaf cake with a crunchy lemon sugar topping.',
    price: '£4.50',
    image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=80&w=1974&auto=format&fit=crop'
  }
];

const ProductMenu: React.FC = () => {
  return (
    <section id="menu" className="menu-section">
      <div className="container">
        <div className="section-title">
          <h2>Our Signature Bakes</h2>
          <p>Everything is baked in small batches using the finest local ingredients. Freshness guaranteed.</p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="product-footer">
                  <span className="price">{product.price}</span>
                  <button className="btn btn-primary btn-sm">Add to Order</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductMenu;
