import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import './ProductCard.scss';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img 
          src={product.image} 
          alt={product.name}
          className="product-image"
        />
        <div className="product-overlay">
          <span className="product-category">{product.category}</span>
        </div>
      </div>
      
      <div className="product-info">
        <span className="product-brand">{product.brand}</span>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        
        <div className="product-meta">
          <span className="product-size">{product.size}</span>
          <span className="product-price">${product.price}</span>
        </div>
        
        <button 
          className="add-to-cart-btn"
          onClick={handleAddToCart}
        >
          <span className="btn-icon">✦</span>
          Add to Collection
        </button>
      </div>
      
      <div className="card-corner top-left"></div>
      <div className="card-corner top-right"></div>
      <div className="card-corner bottom-left"></div>
      <div className="card-corner bottom-right"></div>
    </div>
  );
};

export default ProductCard;

