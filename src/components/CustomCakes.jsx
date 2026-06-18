import { motion } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';
import cakeImg from '../assets/cake_varieties.png';

export default function CustomCakes() {
  const textVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }
    }
  };

  return (
    <section className="custom-cakes" id="contact">
      <div className="custom-cakes-container">
        <motion.div
          className="custom-cakes-content"
          variants={textVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
        >
          <span
            className="uppercase-label text-accent"
            style={{ marginBottom: '1.5rem', display: 'block' }}
          >
            ORDER INQUIRIES
          </span>
          <h2 className="custom-cakes-title">
            Cakes made <span>just</span><br />
            for the occasion.
          </h2>
          <p className="custom-cakes-desc font-sans">
            Weddings, birthdays, anniversaries, or a sweet weekend craving. Tell us your dream design, flavor, and size, and we will bake a masterpiece to match. Contact us directly to discuss your custom requirements:
          </p>
          <div className="custom-cakes-contact">
            <motion.a
              href="https://wa.me/919677224520?text=Hello%20KSM%20Baking!%20I'd%20like%20to%20inquire%20about%20a%20custom%20cake%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="custom-cakes-link-item"
              whileHover={{ x: 5 }}
            >
              <span className="contact-icon-wrapper">
                <MessageCircle size={18} />
              </span>
              <span className="font-sans">Chat on WhatsApp</span>
            </motion.a>
            <motion.a
              href="tel:9677224520"
              className="custom-cakes-link-item"
              whileHover={{ x: 5 }}
            >
              <span className="contact-icon-wrapper">
                <Phone size={18} />
              </span>
              <span className="font-sans">Call 9677224520</span>
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          className="custom-cakes-image-container"
          variants={imageVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
        >
          <img
            src={cakeImg}
            alt="Signature custom celebration cakes from KSM Baking"
            className="custom-cakes-img"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
}
