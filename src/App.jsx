import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store';
import Header from './components/Header';
import Catalog from './pages/Catalog';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import './App.scss';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="app">
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Catalog />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </main>
          <footer className="footer">
            <div className="footer-content">
              <div className="footer-logo">
                <span className="footer-icon">✦</span>
                <span className="footer-brand">LIRON</span>
              </div>
              <p className="footer-tagline">Luxury Perfumes from the Heart of Dubai</p>
              <div className="footer-decoration">
                <div className="footer-line"></div>
                <span>❖</span>
                <div className="footer-line"></div>
              </div>
              <p className="footer-copyright">© 2024 Liron Perfumes. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </Router>
    </Provider>
  );
}

export default App;
