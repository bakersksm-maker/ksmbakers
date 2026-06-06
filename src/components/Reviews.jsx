import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import review1 from '../assets/Reviews/1.PNG';
import review2 from '../assets/Reviews/2.PNG';
import review3 from '../assets/Reviews/3.PNG';

export default function Reviews() {
  const [selectedReview, setSelectedReview] = useState(null);

  const reviewsData = [
    { id: 1, image: review1, alt: "Customer review 1" },
    { id: 2, image: review2, alt: "Customer review 2" },
    { id: 3, image: review3, alt: "Customer review 3" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="reviews-section" id="reviews">
      <div className="reviews-container">
        <motion.div 
          className="reviews-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="uppercase-label">TESTIMONIALS</span>
          <h2 className="reviews-title">Loved by our Community</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem', fontSize: '1rem' }} className="font-sans">
            Click on any review card to expand and read details.
          </p>
        </motion.div>

        <motion.div 
          className="reviews-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
        >
          {reviewsData.map((review) => (
            <motion.div 
              key={review.id}
              className="review-card"
              variants={cardVariants}
              onClick={() => setSelectedReview(review)}
              whileHover={{ y: -8 }}
            >
              <img 
                src={review.image} 
                alt={review.alt} 
                className="review-img"
                loading="lazy"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedReview && (
          <motion.div 
            className="review-lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedReview(null)}
          >
            <motion.div 
              className="review-lightbox-content"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="lightbox-close" 
                onClick={() => setSelectedReview(null)}
                aria-label="Close Lightbox"
              >
                <X size={28} />
              </button>
              <img 
                src={selectedReview.image} 
                alt={selectedReview.alt} 
                className="lightbox-img" 
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
