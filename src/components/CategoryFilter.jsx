// src/components/CategoryFilter.jsx
const CategoryFilter = ({ categories, selectedCategories, setSelectedCategories }) => {
  const handleCategoryChange = (category) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  return (
    <div className="filter-section">
      <h4>Categories</h4>
      {categories.map(category => (
        <label key={category} className="filter-option">
          <input
            type="checkbox"
            checked={selectedCategories.includes(category)}
            onChange={() => handleCategoryChange(category)}
          />
          {category}
          <br />
        </label>
        
      ))}
    </div>
  );
};

export default CategoryFilter;