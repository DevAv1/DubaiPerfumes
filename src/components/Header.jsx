import { useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import './Header.scss';

const Header = () => {
  const { totalQuantity } = useSelector((state) => state.cart);
  const location = useLocation();

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-icon">✦</span>
          <div className="logo-text">
            <h1>LIRON</h1>
            <span className="logo-subtitle">Dubai Perfumes</span>
          </div>
        </Link>
        
        <nav className="nav">
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            Collection
          </Link>
          <Link 
            to="/cart" 
            className={`nav-link cart-link ${location.pathname === '/cart' ? 'active' : ''}`}
          >
            <span className="cart-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 6h15l-1.5 9h-12L6 6z" />
                <path d="M6 6L5 3H2" />
                <circle cx="9" cy="20" r="1" />
                <circle cx="18" cy="20" r="1" />
              </svg>
              {totalQuantity > 0 && (
                <span className="cart-badge">{totalQuantity}</span>
              )}
            </span>
            Cart
          </Link>
        </nav>
      </div>
      
      <div className="header-decoration">
        <div className="gold-line"></div>
        <span className="decoration-symbol">❖</span>
        <div className="gold-line"></div>
      </div>
    </header>
  );
};

export default Header;

