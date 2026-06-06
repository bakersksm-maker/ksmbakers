import { motion } from 'framer-motion';
import { Mail, Instagram } from 'lucide-react';
import cakeImg from '../assets/maincakehere.png';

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
    <section className="custom-cakes" id="custom-cakes">
      <div className="custom-cakes-container">
        <motion.div
          className="custom-cakes-content"
          variants={textVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
        >
          <span
            className="uppercase-label"
            style={{ color: 'rgba(255, 245, 247, 0.75)', marginBottom: '1.5rem' }}
          >
            Custom Cakes
          </span>
          <h2 className="custom-cakes-title">
            Cakes made <span>just</span><br />
            for the occasion.
          </h2>
          <p className="custom-cakes-desc font-sans">
            Weddings, birthdays, quiet Sundays. Tell us the moment and
            we'll design a cake to match — flavors, flowers, and all. Reach out directly to discuss your custom cake:
          </p>
          <div className="custom-cakes-contact">
            <motion.a
              href="https://api.whatsapp.com/send/?phone=%2B919841076925&text&type=phone_number&app_absent=0&utm_source=ig"
              target="_blank"
              rel="noopener noreferrer"
              className="custom-cakes-link-item"
              whileHover={{ x: 5 }}
            >
              <span className="contact-icon-wrapper">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.458L0 24zm6.59-4.846c1.6.95 3.18 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.967C16.59 1.973 14.113.95 11.49.95c-5.447 0-9.876 4.372-9.88 9.8c-.001 1.764.463 3.49 1.345 5.021l-.974 3.559 3.666-.95zm11.75-5.589c-.31-.154-1.834-.894-2.115-.994-.28-.102-.485-.153-.69.152-.204.307-.79.994-.97 1.199-.18.203-.359.229-.668.075-1.493-.746-2.526-1.3-3.535-2.148-.266-.225-.41-.484-.132-.806.27-.312.602-.728.903-1.093.1-.115.163-.19.243-.314.082-.124.041-.233-.021-.357-.062-.124-.485-1.157-.665-1.582-.175-.419-.348-.362-.485-.369-.126-.006-.271-.007-.417-.007-.146 0-.383.054-.583.27-.2.217-.764.737-.764 1.797s.783 2.083.893 2.228c.11.144 1.54 2.316 3.731 3.239.52.22 1.012.379 1.357.487.522.164.997.141 1.373.087.419-.06 1.834-.739 2.09-1.453.256-.714.256-1.326.18-1.453-.076-.127-.282-.204-.593-.358z" />
                </svg>
              </span>
              <span>WhatsApp order details</span>
            </motion.a>
            <motion.a
              href="https://instagram.com/creamy_cake_pops"
              target="_blank"
              rel="noopener noreferrer"
              className="custom-cakes-link-item"
              whileHover={{ x: 5 }}
            >
              <span className="contact-icon-wrapper">
                <Instagram size={16} />
              </span>
              <span>@creamycakepops</span>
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
            alt="Signature layered chocolate cake with raspberries and glossy drip"
            className="custom-cakes-img"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
}
