import React from 'react';

const SizeFilter = ({ sizes, selectedSizes, setSelectedSizes }) => {
  const handleChange = (size) => {
    if (selectedSizes.includes(size)) {
      setSelectedSizes(selectedSizes.filter(s => s !== size));
    } else {
      setSelectedSizes([...selectedSizes, size]);
    }
  };

  return (
    <div>
      <label>Sizes:</label>
      <div >
        {sizes.map(size => (
          <label key={size} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <input
              type="checkbox"
              checked={selectedSizes.includes(size)}
              onChange={() => handleChange(size)}
            />
            {size}
            <br />

          </label>
        ))}
      </div>
    </div>
  );
};

export default SizeFilter;
