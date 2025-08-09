import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import products from '../data/products';
import Rating from '../components/Rating';
import styles from '../styles/ProductDetail.module.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    const foundProduct = products.find(p => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
      setSelectedColor(foundProduct.colors[0]);
      setSelectedSize(foundProduct.sizes[0]);
      
      const related = products.filter(
        p => p.category === foundProduct.category && p.id !== foundProduct.id
      ).slice(0, 4);
      setRelatedProducts(related);
    } else {
      navigate('/shop');
    }
  }, [id, navigate]);

  const handleAddToCart = () => {
    const message = `I want to buy ${quantity} ${product.name} (Size: ${selectedSize}, Color: ${selectedColor}) for ₦${product.price * quantity}`;
    const whatsappUrl = `https://wa.me/2348088981691?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  if (!product) return <div className={styles.loading}>Loading...</div>;

  return (
    <div className={styles.productDetail}>
      <div className={styles.productContainer}>
        {/* Product Images */}
        <div className={styles.productImages}>
          {product.images.map((img, index) => (
            <img 
              key={index}
              src={`${img}`}
              alt={`${product.name} ${index + 1}`}
              className={styles.productImage}
            />
          ))}
        </div>
        
        {/* Product Info */}
        <div className={styles.productInfo}>
          <h1 className={styles.productTitle}>{product.name}</h1>
          <div className={styles.priceRating}>
            <span className={styles.price}>₦{product.price.toLocaleString()}</span>
            <Rating value={product.rating} />
            <span className={styles.reviewCount}>({product.reviews.length} reviews)</span>
          </div>
          
          <p className={styles.description}>{product.description}</p>
          
          {/* Color Options */}
          <div className={styles.optionGroup}>
            <label className={styles.optionLabel}>Color:</label>
            <div className={styles.colorSelector}>
              {product.colors.map(color => (
                <button
                  key={color}
                  className={`${styles.colorBtn} ${selectedColor === color ? styles.activeColor : ''}`}
                  style={{ backgroundColor: color.toLowerCase() }}
                  onClick={() => setSelectedColor(color)}
                  aria-label={color}
                />
              ))}
            </div>
          </div>
          
          {/* Size Options */}
          <div className={styles.optionGroup}>
            <label className={styles.optionLabel}>Size:</label>
            <div className={styles.sizeSelector}>
              {product.sizes.map(size => (
                <button
                  key={size}
                  className={`${styles.sizeBtn} ${selectedSize === size ? styles.activeSize : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          
          {/* Quantity */}
          <div className={styles.optionGroup}>
            <label className={styles.optionLabel}>Quantity:</label>
            <div className={styles.quantityControl}>
              <input
                type="number"
                min="1"
                max={product.stock}
                value={quantity}
                className={styles.quantityInput}
                onChange={(e) => {
                  const value = Math.min(Math.max(1, parseInt(e.target.value) || 1), product.stock);
                  setQuantity(value);
                }}
              />
              <span className={styles.stockInfo}>{product.stock} available</span>
            </div>
          </div>
          
          <button className={styles.addToCartBtn} onClick={handleAddToCart}>
            Buy via WhatsApp
          </button>
          
          {/* Product Meta */}
          <div className={styles.productMeta}>
            <p><strong>Material:</strong> {product.material}</p>
            <p><strong>Category:</strong> {product.category}</p>
            <div className={styles.tags}>
              {product.tags.map(tag => (
                <span key={tag} className={styles.tag}>#{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Reviews Section */}
      <div className={styles.reviewsSection}>
        <h2 className={styles.sectionTitle}>Customer Reviews</h2>
        {product.reviews.length > 0 ? (
          <div className={styles.reviewsList}>
            {product.reviews.map((review, index) => (
              <div key={index} className={styles.review}>
                <Rating value={review.rating} />
                <p className={styles.reviewComment}>{review.comment}</p>
                <p className={styles.reviewUser}>- {review.user}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className={styles.noReviews}>No reviews yet.</p>
        )}
      </div>
      
      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className={styles.relatedProducts}>
          <h2 className={styles.sectionTitle}>You May Also Like</h2>
          <div className={styles.relatedGrid}>
            {relatedProducts.map(related => (
              <div 
                key={related.id} 
                className={styles.relatedItem}
                onClick={() => navigate(`/product/${related.id}`)}
              >
                <img 
                  src={`${related.images[0]}`} 
                  alt={related.name} 
                  className={styles.relatedImage}
                />
                <h3 className={styles.relatedTitle}>{related.name}</h3>
                <span className={styles.relatedPrice}>₦{related.price.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;