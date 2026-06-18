import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Plus, Minus, Send, Phone, CheckCircle2 } from 'lucide-react';
import khunafaImg from '../assets/khunafa_chocolate.png';
import cakesImg from '../assets/cake_varieties.png';
import eggCakeImg from '../assets/egg_cake_mutta_mitaai.png';
import brownieImg from '../assets/brownie.png';

export default function CounterSelection() {
  const products = [
    {
      id: 'khunafa',
      name: 'KHUNAFA CHOCOLATE',
      tagline: 'MIDDLE EASTERN DELIGHT',
      price: 320,
      priceLabel: '₹320',
      description: 'Decadent chocolate layers combined with crispy roasted vermicelli, premium pistachios, and warm sweet syrup. A perfect blend of crunch and rich cocoa.',
      image: khunafaImg,
      color: 'rgba(74, 117, 89, 0.4)',
      borderColor: '#4A7559',
    },
    {
      id: 'cakes',
      name: 'ALL CAKE VARIETIES',
      tagline: 'MADE FOR OCCASIONS',
      price: 650,
      priceLabel: 'From ₹650/kg',
      description: 'Custom celebration cakes crafted to perfection. Choose from premium Chocolate Drip, fresh Mango gateau, classic Strawberry Forest, or custom birthday designs.',
      image: cakesImg,
      color: 'rgba(106, 76, 122, 0.4)',
      borderColor: '#6A4C7A',
    },
    {
      id: 'egg-cake',
      name: 'EGG CAKE WITH MUTTA MITAAI',
      tagline: 'SOFT & DELICIOUS',
      price: 190,
      priceLabel: '₹190',
      description: 'Soft, buttery, and delicious homemade golden sponge cake, accompanied by a side of colorful sweet Mutta Mitaai candies. A nostalgic treat!',
      image: eggCakeImg,
      color: 'rgba(176, 59, 87, 0.4)',
      borderColor: '#B03B57',
    },
    {
      id: 'brownie',
      name: 'BROWNIE',
      tagline: 'FUDGY & DECADENT',
      price: 90,
      priceLabel: '₹90',
      description: 'Rich, ultra-fudgy double chocolate brownies loaded with premium chocolate chips and chocolate drizzle. Crispy crinkly top with a dense center.',
      image: brownieImg,
      color: 'rgba(153, 97, 61, 0.4)',
      borderColor: '#99613D',
    },
  ];

  const [cart, setCart] = useState({
    khunafa: 0,
    cakes: 0,
    'egg-cake': 0,
    brownie: 0,
  });

  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleIncrement = (id) => {
    setCart((prev) => ({ ...prev, [id]: prev[id] + 1 }));
  };

  const handleDecrement = (id) => {
    setCart((prev) => ({ ...prev, [id]: Math.max(0, prev[id] - 1) }));
  };

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalPrice = products.reduce((sum, item) => sum + (cart[item.id] * item.price), 0);

  const handleWhatsAppOrder = () => {
    const activeItems = products.filter(p => cart[p.id] > 0);
    if (activeItems.length === 0) return;

    let message = `Hello KSM Baking! 👨‍🍳\nI'd like to place a homemade order:\n\n`;
    activeItems.forEach(item => {
      message += `• *${item.name}* x ${cart[item.id]} (${item.priceLabel})\n`;
    });
    message += `\n*Total Estimated:* ₹${totalPrice}\n\nPlease let me know availability and payment details. Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919677224520?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
    setOrderPlaced(true);
    setTimeout(() => setOrderPlaced(false), 5000);
  };

  return (
    <section className="counter-section" id="menu">
      <div className="counter-container">

        {/* Section Title */}
        <motion.div
          className="counter-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="counter-title-wrap">
            <span className="uppercase-label text-accent">OUR SPECIALTIES</span>
            <h2 className="counter-title">Baked Fresh Daily</h2>
          </div>
          <p className="counter-info font-sans">
            Fresh homemade bakes made to order. Click below to add items and generate your direct order.
          </p>
        </motion.div>

        {/* Menu Grid */}
        <div className="menu-grid">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              className="menu-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{
                '--glow-color': product.color,
                '--border-color': product.borderColor,
              }}
            >
              <div className="menu-image-container">
                <img
                  src={product.image}
                  alt={product.name}
                  className="menu-img"
                  loading="lazy"
                />
                <div className="menu-image-overlay"></div>
                <span className="menu-badge" style={{ backgroundColor: product.borderColor }}>
                  {product.tagline}
                </span>
              </div>

              <div className="menu-details">
                <div className="menu-card-header">
                  <h3 className="menu-product-name">{product.name}</h3>
                  <span className="menu-product-price">{product.priceLabel}</span>
                </div>
                <p className="menu-product-desc font-sans">{product.description}</p>

                {/* Quantity Selectors */}
                <div className="menu-qty-actions font-sans">
                  <button
                    onClick={() => handleDecrement(product.id)}
                    className="qty-btn minus"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="qty-count">{cart[product.id]}</span>
                  <button
                    onClick={() => handleIncrement(product.id)}
                    className="qty-btn plus"
                    aria-label="Increase quantity"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Order Summary */}
        <AnimatePresence>
          {totalItems > 0 && (
            <motion.div
              className="order-summary-bar"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="order-summary-content">
                <div className="summary-left font-sans">
                  <div className="summary-badge">
                    <ShoppingBag size={18} />
                    <span>{totalItems} {totalItems === 1 ? 'item' : 'items'} selected</span>
                  </div>
                  <div className="summary-price">
                    Estimated Total: <span className="price-bold">₹{totalPrice}</span>
                  </div>
                </div>

                <div className="summary-right">
                  <motion.button
                    onClick={handleWhatsAppOrder}
                    className="summary-order-btn whatsapp"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Send size={18} />
                    <span>Order via WhatsApp</span>
                  </motion.button>

                  <a href="tel:9677224520" className="summary-order-btn call font-sans">
                    <Phone size={18} />
                    <span>Call to Order</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Success Toast */}
        <AnimatePresence>
          {orderPlaced && (
            <motion.div
              className="toast-notification font-sans"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <CheckCircle2 className="toast-icon" />
              <div>
                <strong>WhatsApp Opened!</strong>
                <p>Please send the pre-filled text to place your order.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
