import React from 'react';

const PriceFilter = ({ priceRange, setPriceRange, maxPrice }) => {
  const handleChange = (e) => {
    const value = Number(e.target.value);
    setPriceRange([0, value]);
  };

  return (
    <div>
      <label htmlFor="priceRange">Price up to: ₦{priceRange[1]}</label>
      <input
        id="priceRange"
        type="range"
        min={4500}
        max={maxPrice}
        value={priceRange[1]}
        onChange={handleChange}
        style={{ width: '100%' }}
      />
    </div>
  );
};

export default PriceFilter;
