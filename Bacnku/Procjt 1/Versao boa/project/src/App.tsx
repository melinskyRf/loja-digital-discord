import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { TranslationProvider } from './contexts/TranslationContext';
import { StoreProvider } from './contexts/StoreContext';
import { PurchaseProvider } from './contexts/PurchaseContext';
import { SupportProvider } from './contexts/SupportContext';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { ProductProvider } from './contexts/ProductContext';
import { ReviewProvider } from './contexts/ReviewContext';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Games from './pages/Games';
import GameProducts from './pages/GameProducts';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import AdminPanel from './pages/AdminPanel';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Support from './pages/Support';

function App() {
  return (
    <ThemeProvider>
      <TranslationProvider>
        <StoreProvider>
          <AuthProvider>
            <CartProvider>
              <ProductProvider>
                <ReviewProvider>
                  <PurchaseProvider>
                    <SupportProvider>
                      <Router>
                        <div className="min-h-screen bg-background text-text">
                          <Header />
                          <main>
                            <Routes>
                              <Route path="/" element={<Home />} />
                              <Route path="/product/:id" element={<ProductDetail />} />
                              <Route path="/products" element={<Games />} />
                              <Route path="/games/:gameId" element={<GameProducts />} />
                              <Route path="/about" element={<About />} />
                              <Route path="/login" element={<Login />} />
                              <Route path="/register" element={<Register />} />
                              <Route path="/profile" element={<Profile />} />
                              <Route path="/admin" element={<AdminPanel />} />
                              <Route path="/cart" element={<Cart />} />
                              <Route path="/checkout" element={<Checkout />} />
                              <Route path="/support" element={<Support />} />
                            </Routes>
                          </main>
                          <Footer />
                          <Toaster position="top-right" />
                        </div>
                      </Router>
                    </SupportProvider>
                  </PurchaseProvider>
                </ReviewProvider>
              </ProductProvider>
            </CartProvider>
          </AuthProvider>
        </StoreProvider>
      </TranslationProvider>
    </ThemeProvider>
  );
}

export default App;