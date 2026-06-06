import { motion } from 'framer-motion';
import logoImg from '../assets/logo.jpg';

export default function Footer() {
  const footerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: 'easeOut' }
    }
  };

  return (
    <footer className="footer" id="visit">
      <motion.div
        className="footer-container"
        variants={footerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="footer-brand">
          <a href="#" className="footer-logo">
            <img src={logoImg} alt="Creamy Cake Pops Logo" className="logo-img" />
            Creamy <span>Cake Pops</span>
          </a>
          <p className="footer-desc">
            Indulge in the sweetness of Chennai with Creamy Cake Pops, a 10-year-old cake shop in the heart of Tamil Nadu.
          </p>
        </div>

        <div className="footer-col font-sans">
          <h4 className="footer-title">Visit</h4>
          <p className="footer-text">
            2/50, Warren Rd, Natesan Colony, Mylapore, Chennai, Tamil Nadu 600018<br />
            Mon-Sun &nbsp;•&nbsp; 11am – 9pm
          </p>
        </div>

        <div className="footer-col font-sans">
          <h4 className="footer-title">Reach us</h4>
          <p className="footer-text">
            instagram.com/creamy_cake_pops<br />
            +91 98410 76925
          </p>
        </div>
      </motion.div>

      <div className="footer-bottom">
        <p className="footer-copyright font-sans">
          © {new Date().getFullYear()} Creamy Cake Pops. Baked with patience.
        </p>
      </div>
    </footer>
  );
}
