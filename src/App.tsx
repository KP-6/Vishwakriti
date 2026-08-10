import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Cart } from './pages/Cart';
import { Account } from './pages/Account';
import { Checkout } from './pages/Checkout';
import { OrderConfirmation } from './pages/OrderConfirmation';
import { CategoryPage } from './pages/CategoryPage';
import { ProductPage } from './pages/ProductPage';
import { AllProducts } from './pages/AllProducts';
import { Chatbot } from './components/Chatbot';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Blog } from './pages/Blog';
import { Careers } from './pages/Careers';
import { ShippingPolicy } from './pages/ShippingPolicy';
import { Returns } from './pages/Returns';
import { FAQ } from './pages/FAQ';
import { PrivacyPolicy } from './pages/PrivacyPolicy';

function App() {
  const [isChatbotVisible, setIsChatbotVisible] = useState(false); // State to toggle the chatbot

  const toggleChatbot = () => {
    setIsChatbotVisible((prevState) => !prevState); // Toggle the visibility of the chatbot
  };

  return (
    <Router>
      <div className="min-h-screen bg-amber-50 flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            {/* Main Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<AllProducts />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/account" element={<Account />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-confirmation/:orderId" element={<OrderConfirmation />} />
            <Route path="/category/:categoryId" element={<CategoryPage />} />
            <Route path="/product/:productId" element={<ProductPage />} />

            {/* Footer Links */}
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/shipping" element={<ShippingPolicy />} />
            <Route path="/returns" element={<Returns />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
          </Routes>
        </main>
        <Footer />

        {/* Button to toggle the visibility of the chatbot */}
        <button
          onClick={toggleChatbot}
          className="fixed bottom-4 right-4 p-4 bg-amber-700 text-white rounded-full shadow-lg hover:bg-amber-800"
        >
          {isChatbotVisible ? 'Close' : 'Need Help?'}
        </button>

        {/* Conditionally render the chatbot */}
        {isChatbotVisible && <Chatbot />}
      </div>
    </Router>
  );
}

export default App;
