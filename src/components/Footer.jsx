import { motion } from 'framer-motion';
import { ChefHat, Heart, Award, Phone, MessageCircle } from 'lucide-react';

export default function Footer() {
  const footerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: 'easeOut' }
    }
  };

  const featureItems = [
    {
      icon: <Award className="feature-icon" size={24} />,
      title: 'FRESHLY HOMEMADE'
    },
    {
      icon: <Heart className="feature-icon" size={24} />,
      title: 'DELICIOUS TASTE'
    },
    {
      icon: <ChefHat className="feature-icon" size={24} />,
      title: 'MADE WITH CARE'
    }
  ];

  return (
    <footer className="footer" id="contact">
      {/* Flyer bottom banners */}
      <div className="footer-banners-grid">
        {featureItems.map((item, index) => (
          <motion.div
            key={index}
            className="footer-banner-card font-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >
            {item.icon}
            <span>{item.title}</span>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="footer-container"
        variants={footerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="footer-brand">
          <a href="#" className="footer-logo">
            <ChefHat size={32} className="logo-icon text-accent" />
            KSM <span className="logo-span">Baking</span>
          </a>
          <p className="footer-desc">
            Indulge in fresh, custom-made bakes crafted with passion. We specialize in chocolate khunafas, custom cakes, brownies, and egg cakes. Orders are undertaken with home-delivery options.
          </p>
        </div>

        <div className="footer-col font-sans">
          <h4 className="footer-title">Ordering Hours</h4>
          <p className="footer-text">
            Place your order in advance:<br />
            Mon-Sun &nbsp;•&nbsp; 9:00 AM – 9:00 PM<br />
            Freshly prepared for your event!
          </p>
        </div>

        <div className="footer-col font-sans">
          <h4 className="footer-title">Get In Touch</h4>
          <div className="footer-contact-links">
            <a href="tel:9677224520" className="footer-link-item">
              <Phone size={16} />
              <span>+91 9677224520</span>
            </a>
            <a href="https://wa.me/919677224520" target="_blank" rel="noopener noreferrer" className="footer-link-item">
              <MessageCircle size={16} />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </motion.div>

      <div className="footer-bottom">
        <p className="footer-copyright font-sans">
          © {new Date().getFullYear()} KSM Baking. Homemade with love & care.
        </p>
      </div>
    </footer>
  );
}
