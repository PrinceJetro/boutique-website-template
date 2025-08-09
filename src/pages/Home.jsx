import { useNavigate } from 'react-router-dom';
import { FaArrowRight, FaEnvelope } from 'react-icons/fa';
import styles from '../styles/Home.module.css';

const Home = () => {
  const navigate = useNavigate();
  
  return (
    <div className={styles['home-page']}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles['hero-content']}>
          <h1>Elevate Your Style</h1>
          <p className={styles.subtitle}>Discover curated fashion pieces that tell your story</p>
          <button
            className={styles['shop-now-btn']}
            onClick={() => navigate('/shop')}
          >
            Explore Collection <FaArrowRight className={styles.icon} />
          </button>
        </div>
        <div className={styles['hero-overlay']}></div>
      </section>

      {/* Featured Categories */}
      <section className={styles['featured-categories']}>
        <div className={styles['section-header']}>
          <h2>Shop by Category</h2>
          <p>Find your perfect look in our curated collections</p>
        </div>

        <div className={styles['categories-grid']}>
          <div
            className={`${styles['category-card']} ${styles.women}`}
            onClick={() => navigate('/shop?category=Female')}
          >
            <div className={styles['card-content']}>
              <h3>Women's Collection</h3>
              <button className={styles['category-btn']}>
                Shop Now <FaArrowRight className={styles.icon} />
              </button>
            </div>
          </div>

          <div
            className={`${styles['category-card']} ${styles.men}`}
            onClick={() => navigate('/shop?category=Male')}
          >
            <div className={styles['card-content']}>
              <h3>Men's Collection</h3>
              <button className={styles['category-btn']}>
                Shop Now <FaArrowRight className={styles.icon} />
              </button>
            </div>
          </div>

          <div
            className={`${styles['category-card']} ${styles.accessories}`}
            onClick={() => navigate('/shop?category=Accessories')}
          >
            <div className={styles['card-content']}>
              <h3>Accessories</h3>
              <button className={styles['category-btn']}>
                Shop Now <FaArrowRight className={styles.icon} />
              </button>
            </div>
          </div>

          <div
            className={`${styles['category-card']} ${styles['new-arrivals']}`}
            onClick={() => navigate('/shop?sort=newest')}
          >
            <div className={styles['card-content']}>
              <h3>New Arrivals</h3>
              <button className={styles['category-btn']}>
                Explore <FaArrowRight className={styles.icon} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className={styles.newsletter}>
        <div className={styles['newsletter-container']}>
          <div className={styles['newsletter-content']}>
            <h2>Join Our Fashion Community</h2>
            <p>Subscribe to receive exclusive offers, styling tips, and first access to new collections</p>

            <form className={styles['newsletter-form']}>
              <div className={styles['input-group']}>
                <FaEnvelope className={styles['input-icon']} />
                <input
                  type="email"
                  placeholder="Your email address"
                  required
                />
              </div>
              <button type="submit" className={styles['subscribe-btn']}>
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;