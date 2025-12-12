import { useState } from 'react';
import ProductCard from '../../components/ProductCard';
import { perfumes } from '../../data/perfumes';
import './Catalog.scss';

const Catalog = () => {
  const [filter, setFilter] = useState('All');
  
  const categories = ['All', ...new Set(perfumes.map(p => p.category))];
  
  const filteredPerfumes = filter === 'All' 
    ? perfumes 
    : perfumes.filter(p => p.category === filter);

  return (
    <div className="catalog">
      <div className="catalog-hero">
        <div className="hero-content">
          <span className="hero-subtitle">Experience Luxury</span>
          <h1 className="hero-title">The Art of Arabian Perfumery</h1>
          <p className="hero-description">
            Discover our exclusive collection of handcrafted fragrances from the heart of Dubai,
            where ancient traditions meet modern elegance.
          </p>
        </div>
        <div className="hero-pattern"></div>
      </div>

      <div className="catalog-content">
        <div className="filter-section">
          <span className="filter-label">Filter by</span>
          <div className="filter-buttons">
            {categories.map(category => (
              <button
                key={category}
                className={`filter-btn ${filter === category ? 'active' : ''}`}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="products-grid">
          {filteredPerfumes.map((product, index) => (
            <div 
              key={product.id} 
              className="product-wrapper"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Catalog;

