import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import logoImg from '../assets/logo.jpg';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Shop', href: '#shop' },
    { label: 'Custom Cakes', href: '#custom-cakes' },
    { label: 'Testimonials', href: '#reviews' },
    { label: 'Visit', href: '#visit' }
  ];

  return (
    <>
      <motion.nav
        className={`header-nav ${isScrolled ? 'scrolled' : ''}`}
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <a href="#" className="logo">
          <img src={logoImg} alt="Creamy Cake Pops Logo" className="logo-img" />
          Creamy <span>Cake Pops</span>
        </a>

        <div className="nav-links">
          {navItems.map((item, index) => (
            <motion.a
              key={item.label}
              href={item.href}
              className="nav-link"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1, ease: 'easeOut' }}
            >
              {item.label}
            </motion.a>
          ))}
        </div>

        <motion.a
          href="#custom-cakes"
          className="order-btn"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Order
        </motion.a>

        <button
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Toggle Menu"
        >
          <Menu size={24} />
        </button>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="mobile-nav-overlay"
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ type: 'tween', duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              className="mobile-close"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close Menu"
            >
              <X size={28} />
            </button>

            {navItems.map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                className="mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                {item.label}
              </motion.a>
            ))}

            <motion.a
              href="#custom-cakes"
              className="order-btn"
              style={{ display: 'block', fontSize: '1.2rem', marginTop: '2rem', textAlign: 'center' }}
              onClick={() => setMobileMenuOpen(false)}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              Order
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
