import { motion } from 'framer-motion';
import popCake from '../assets/popcake.jpg';
import koreanCheese from '../assets/koreancheesebun.jpg';
import brownie from '../assets/brownie.jpg';
import popsicle from '../assets/popsicle.jpg';
import bananaWalnut from '../assets/bananawalnutcake.jpg'
import tiramisuCheese from '../assets/tiramisucheesecake.jpg'

export default function CounterSelection() {
  const products = [
    {
      id: '01',
      category: 'Mini Cakes',
      name: 'Pop Cake',
      price: '₹55',
      image: popCake,
    },
    {
      id: '02',
      category: 'Snacks',
      name: 'Korean Cheese Bun',
      price: '₹145',
      image: koreanCheese,
    },
    {
      id: '03',
      category: 'Desserts',
      name: 'Brownie',
      price: '₹160',
      image: brownie,
    },
    {
      id: '04',
      category: 'Cakes',
      name: 'Banana Walnut Cake',
      price: '₹117',
      image: bananaWalnut,
    },
    {
      id: '05',
      category: 'Frozen Treats',
      name: 'Popsicle',
      price: '₹80',
      image: popsicle,
    },
    {
      id: '06',
      category: 'Desserts',
      name: 'Tiramisu Cheesecake',
      price: '₹180',
      image: tiramisuCheese,
    },
  ];

  const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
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
    <section className="counter-section" id="shop">
      <div className="counter-container">
        <motion.div
          className="counter-header"
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
        >
          <div className="counter-title-wrap">
            <span className="uppercase-label">The Counter</span>
            <h2 className="counter-title">Popular Items</h2>
          </div>
          <p className="counter-info font-sans">
            Available fresh from 11am. Quantities are limited; we bake until we sell out.
          </p>
        </motion.div>

        <motion.div
          className="products-grid"
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              className="product-card"
              variants={cardVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="product-image-container">
                <span className="product-badge">{product.category}</span>
                <span className="product-number">{product.id}</span>
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-img"
                  loading="lazy"
                />
              </div>
              <div className="product-details font-sans">
                <h3 className="product-name">{product.name}</h3>
                <span className="product-price">{product.price}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
