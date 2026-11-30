import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import SEO from './components/SEO';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Contact from './pages/Contact';
import Recipe from './pages/Recipe';
import WhySatvikana from './pages/WhySatvikana';
import Auth from './pages/Auth';
import Cart from './pages/Cart';
import OrderHistory from './pages/OrderHistory';
import AdminOrders from './pages/AdminOrders';
import ProductInfo from './pages/ProductInfo';
import { CartProvider } from './CartContext';
import { API_BASE_URL } from './config';
import './App.css';

function App() {
  useEffect(() => {
    // Exclude internal admin portals from public visitor counting
    if (window.location.pathname.startsWith('/admin')) {
      return;
    }

    const sessionVisitKey = 'satvikana_session_visited';
    if (!sessionStorage.getItem(sessionVisitKey)) {
      fetch(`${API_BASE_URL}/api/stats/visit/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          path: window.location.pathname,
          referrer: document.referrer || ''
        })
      })
      .then(res => res.json())
      .then(() => {
        sessionStorage.setItem(sessionVisitKey, '1');
      })
      .catch(err => {
        console.debug('Visit tracking note:', err);
      });
    }
  }, []);

  return (
    <CartProvider>
      <Router>
        <SEO />
        <div className="app-container">
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:category" element={<Products />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/recipe" element={<Recipe />} />
              <Route path="/why-satvikana" element={<WhySatvikana />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/order-history" element={<OrderHistory />} />
              <Route path="/admin-orders" element={<AdminOrders />} />
              <Route path="/admin-portal" element={<AdminOrders />} />
              <Route path="/admin" element={<AdminOrders />} />
              {/* Unlisted Packaging & QR Code Verification Page */}
              <Route path="/verify" element={<ProductInfo />} />
              <Route path="/product-info" element={<ProductInfo />} />
            </Routes>
          </main>
          <Footer />
          <WhatsAppButton />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
