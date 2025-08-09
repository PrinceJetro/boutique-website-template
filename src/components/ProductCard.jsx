// src/components/ProductCard.jsx
import Rating from './Rating';

const ProductCard = ({ product, onClick }) => {
  return (
    <div className="product-card" onClick={onClick} style={{width: '100%', cursor: 'pointer'}}>
      <div className="product-image">
        <img src={`${product.images[0]}`} alt={product.name} style={{width: '100%'}} />
        {product.stock < 5 && (
          <span className="low-stock">Only {product.stock} left!</span>
        )}
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <div className="price-rating">
          <span className="price">₦{product.price}</span>
          <Rating value={product.rating} />
        </div>

        {/* Colors */}
        {product.colors && product.colors.length > 0 && (
          <div className="product-colors" style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '6px 0' }}>
            <span style={{ fontSize: '0.95em', color: '#888' }}>Colors:</span>
            {product.colors.map((color, idx) => (
              <span
                key={color + idx}
                title={color}
                style={{
                  display: 'inline-block',
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  background: color.match(/#|rgb|hsl/i) ? color : undefined,
                  backgroundColor: color.match(/#|rgb|hsl/i) ? color : undefined,
                  border: '1px solid #ccc',
                  backgroundImage: !color.match(/#|rgb|hsl/i) ? undefined : undefined,
                  ...(color.match(/#|rgb|hsl/i) ? {} : { background: '#eee', color: '#333', fontSize: '0.7em', textAlign: 'center', lineHeight: '16px' })
                }}
              >
                {!color.match(/#|rgb|hsl/i) ? color[0] : ''}
              </span>
            ))}
          </div>
        )}

        {/* Sizes */}
        {product.sizes && product.sizes.length > 0 && (
          <div className="product-sizes" style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '6px 0' }}>
            <span style={{ fontSize: '0.95em', color: '#888' }}>Sizes:</span>
            {product.sizes.map((size, idx) => (
              <span
                key={size + idx}
                style={{
                  display: 'inline-block',
                  minWidth: 18,
                  padding: '1px 6px',
                  border: '1px solid #ccc',
                  borderRadius: 4,
                  fontSize: '0.85em',
                  background: '#f7f7f7',
                  color: '#333',
                  textAlign: 'center',
                  marginRight: 2
                }}
              >
                {size}
              </span>
            ))}
          </div>
        )}

        <p className="category">{product.category}</p>
      </div>
    </div>
  );
};

export default ProductCard;