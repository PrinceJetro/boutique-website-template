import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import products from '../data/products';
import ProductCard from '../components/ProductCard';
import CategoryFilter from '../components/CategoryFilter';
import PriceFilter from '../components/PriceFilter';
import ColorFilter from '../components/ColorFilter';
import SizeFilter from '../components/SizeFilter';
import styles from '../styles/Shop.module.css'; // CSS Module import

const Shop = () => {
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(true);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState([4500, 1000000]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [sortOption, setSortOption] = useState('newest');
  const navigate = useNavigate();

  // Get all unique categories, colors, sizes for filters
  const categories = [...new Set(products.map(p => p.category))];
  const colors = [...new Set(products.flatMap(p => p.colors))];
  const sizes = [...new Set(products.flatMap(p => p.sizes))];

  useEffect(() => {
    let result = [...products];

    // Search by name or tags
    if (searchTerm.trim() !== "") {
      const term = searchTerm.trim().toLowerCase();
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(term) ||
          (p.tags && p.tags.some(tag => tag.toLowerCase().includes(term)))
      );
    }

    // Filter by selected categories
    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.category));
    }

    // Filter by price range
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Filter by selected colors
    if (selectedColors.length > 0) {
      result = result.filter(p => p.colors.some(color => selectedColors.includes(color)));
    }

    // Filter by selected sizes
    if (selectedSizes.length > 0) {
      result = result.filter(p => p.sizes.some(size => selectedSizes.includes(size)));
    }

    // Sorting
    if (sortOption === 'price-low-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-high-low') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'best-rated') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortOption === 'newest') {
      result.sort((a, b) => b.id - a.id); // Assuming higher id = newer
    }

    setFilteredProducts(result);
  }, [searchTerm, selectedCategories, priceRange, selectedColors, selectedSizes, sortOption]);

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  return (
    <div className={styles.shopPage}>
      <h1 className={styles.pageTitle}>Our Collection</h1>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
        <input
          type="text"
          placeholder="Search products by name or tag..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          style={{
            width: 350,
            maxWidth: '100%',
            padding: '0.7rem 1rem',
            border: '1px solid #ccc',
            borderRadius: 6,
            fontSize: 16
          }}
        />
      </div>
      
      <div className={styles.shopContainer} >
        <div>
          <button
            onClick={() => setShowFilters(f => !f)}
            style={{
              display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, background: 'none', border: 'none', color: '#b88b58', fontWeight: 600, fontSize: 16, cursor: 'pointer', padding: 0
            }}
            aria-expanded={showFilters}
            aria-controls="filtersSidebar"
          >
            <span style={{ display: 'inline-block', transform: showFilters ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>▶</span>
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
          <div
            id="filtersSidebar"
            className={styles.filtersSidebar}
            style={{ display: showFilters ? 'block' : 'none' }}
          >
            <h3 className={styles.filtersTitle}>Filters</h3>
            <CategoryFilter 
              categories={categories}
              selectedCategories={selectedCategories}
              setSelectedCategories={setSelectedCategories}
            />
            <PriceFilter 
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              maxPrice={1000000}
            />
            <ColorFilter 
              colors={colors}
              selectedColors={selectedColors}
              setSelectedColors={setSelectedColors}
            />
            <SizeFilter 
              sizes={sizes}
              selectedSizes={selectedSizes}
              setSelectedSizes={setSelectedSizes}
            />
          </div>
        </div>

        <div className={styles.productsSection}>
          <div className={styles.sortOptions}>
            <label className={styles.sortLabel}>Sort by:</label>
            <select 
              className={styles.sortSelect}
              value={sortOption} 
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="newest">Newest</option>
              <option value="price-low-high">Price: Low to High</option>
              <option value="price-high-low">Price: High to Low</option>
              <option value="best-rated">Best Rated</option>
            </select>
            <span className={styles.productCount}>{filteredProducts.length} products</span>
          </div>
          
          <div className={styles.productsGrid}>
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id}
                product={product}
                onClick={() => handleProductClick(product.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;