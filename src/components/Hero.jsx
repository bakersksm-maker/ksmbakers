import { motion } from 'framer-motion';
import { ChefHat, Phone, Sparkles } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
    }
  };

  // Sparkle particles array
  const sparkles = Array.from({ length: 15 });

  return (
    <section className="hero" id="home">
      {/* Dynamic Gold Sparkle Particles */}
      <div className="sparkles-container">
        {sparkles.map((_, i) => (
          <motion.div
            key={i}
            className="sparkle-particle"
            initial={{
              x: Math.random() * 100 + "%",
              y: Math.random() * 100 + "%",
              scale: Math.random() * 0.5 + 0.5,
              opacity: Math.random() * 0.3 + 0.2
            }}
            animate={{
              y: ["0%", "100%", "0%"],
              opacity: [0.2, 0.7, 0.2],
              scale: [0.5, 1.2, 0.5]
            }}
            transition={{
              duration: Math.random() * 8 + 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Floating Baking Utensils Illustrations (SVG) */}
        <div className="hero-decorations">
          <motion.div 
            className="decor-whisk"
            animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M12 2v14M12 16a3 3 0 0 1-3 3h6a3 3 0 0 1-3-3ZM9 7c0-2.5 1.5-4 3-4s3 1.5 3 4M6 9c0-3.5 2.5-6 6-6s6 2.5 6 6M4 11c0-4.5 3.5-8 8-8s8 3.5 8 8" />
            </svg>
          </motion.div>
          <motion.div 
            className="decor-pin"
            animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="m3 21 3-3M21 3l-3 3M6 18l10-10M8 16l8-8M5 14l5 5M14 5l5 5" />
            </svg>
          </motion.div>
        </div>

        {/* Brand Header Display (Replicates flyer) */}
        <motion.div className="flyer-header-wrapper" variants={itemVariants}>
          <div className="flyer-logo-container">
            <motion.div 
              className="flyer-chef-hat"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChefHat size={48} className="hat-icon" />
            </motion.div>
            <h1 className="flyer-ksm">KSM</h1>
          </div>
          
          <div className="flyer-baking-box">
            <span className="flyer-baking">BAKING</span>
          </div>

          <div className="flyer-ribbon">
            <span className="ribbon-heart">❤</span>
            <span className="ribbon-text">HOME MADE</span>
            <span className="ribbon-heart">❤</span>
          </div>
        </motion.div>

        {/* Orders Undertaken Badge */}
        <motion.div className="orders-undertaken-badge-wrap" variants={itemVariants}>
          <div className="orders-badge">
            <Sparkles size={16} className="badge-sparkle" />
            <span>ORDERS ARE UNDERTAKEN</span>
            <Sparkles size={16} className="badge-sparkle" />
          </div>
        </motion.div>

        <motion.p className="hero-description font-sans" variants={itemVariants}>
          Moist custom celebration cakes, decadent chocolate khunafas, rich fudgy brownies, and delicious homemade egg cakes. Made fresh with premium ingredients, baked to perfection, and delivered with love.
        </motion.p>

        <motion.div className="hero-actions" variants={itemVariants}>
          <motion.a
            href="#menu"
            className="hero-btn"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            Explore Menu
          </motion.a>

          <a href="tel:9677224520" className="hero-link font-sans">
            <Phone size={18} className="phone-icon" />
            <span>Call 9677224520</span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
