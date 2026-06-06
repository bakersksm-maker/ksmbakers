import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroBg from '../assets/hero_bg.png';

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

  return (
    <section className="hero">
      <div className="hero-background">
        <motion.img
          src={heroBg}
          alt="Artisanal sourdough bread, golden croissants, and frosted cake on counter"
          className="hero-img"
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        />
        <div className="hero-overlay"></div>
      </div>

      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="hero-meta" variants={itemVariants}>
          <span className="uppercase-label" style={{ color: 'black', fontWeight: 500 }}>
            10 YEARS &nbsp;•&nbsp; HANDMADE CAKES &nbsp;•&nbsp; CLASSIC FLAVOURS
          </span>
        </motion.div>

        <motion.h1 className="hero-title" variants={itemVariants}>
          Slow bread,<br />
          <span>tender</span> cakes.
        </motion.h1>

        <motion.div className="hero-actions" variants={itemVariants}>
          <motion.a
            href="#shop"
            className="hero-btn"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            See popular items
          </motion.a>

          <a href="#custom-cakes" className="hero-link">
            Commission a custom cake <ArrowRight size={16} style={{ marginLeft: '4px' }} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
