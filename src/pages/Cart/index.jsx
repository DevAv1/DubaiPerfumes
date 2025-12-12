import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { removeFromCart, updateQuantity } from '../../store/cartSlice';
import './Cart.scss';

const Cart = () => {
  const { items, totalAmount } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity < 1) {
      dispatch(removeFromCart(id));
    } else {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <div className="empty-icon">✦</div>
        <h2>Your Collection is Empty</h2>
        <p>Discover our exquisite fragrances and begin your journey</p>
        <Link to="/" className="continue-shopping-btn">
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>Your Collection</h1>
        <span className="cart-count">{items.length} {items.length === 1 ? 'Item' : 'Items'}</span>
      </div>

      <div className="cart-content">
        <div className="cart-items">
          {items.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="item-image">
                <img src={item.image} alt={item.name} />
              </div>
              
              <div className="item-details">
                <span className="item-brand">{item.brand}</span>
                <h3 className="item-name">{item.name}</h3>
                <span className="item-size">{item.size}</span>
              </div>

              <div className="item-quantity">
                <button 
                  className="qty-btn"
                  onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                >
                  −
                </button>
                <span className="qty-value">{item.quantity}</span>
                <button 
                  className="qty-btn"
                  onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                >
                  +
                </button>
              </div>

              <div className="item-price">
                <span className="price-label">Price</span>
                <span className="price-value">${item.price * item.quantity}</span>
              </div>

              <button 
                className="remove-btn"
                onClick={() => handleRemove(item.id)}
                title="Remove item"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <div className="summary-decoration">
            <span>✦</span>
            <div className="decoration-line"></div>
            <span>✦</span>
          </div>
          
          <h2>Order Summary</h2>
          
          <div className="summary-rows">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${totalAmount.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>Complimentary</span>
            </div>
            <div className="summary-row">
              <span>Gift Packaging</span>
              <span>Included</span>
            </div>
          </div>
          
          <div className="summary-total">
            <span>Total</span>
            <span>${totalAmount.toFixed(2)}</span>
          </div>

          <button 
            className="checkout-btn"
            onClick={() => navigate('/checkout')}
          >
            <span>Proceed to Checkout</span>
            <span className="btn-arrow">→</span>
          </button>

          <Link to="/" className="continue-link">
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;

