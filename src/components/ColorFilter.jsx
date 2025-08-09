import React from 'react';

const ColorFilter = ({ colors, selectedColors, setSelectedColors }) => {
  const handleChange = (color) => {
    if (selectedColors.includes(color)) {
      setSelectedColors(selectedColors.filter(c => c !== color));
    } else {
      setSelectedColors([...selectedColors, color]);
    }
  };

  return (
    <div>
      <label>Colors:</label>
      <div >
        {colors.map(color => (
          <label key={color} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <input
              type="checkbox"
              checked={selectedColors.includes(color)}
              onChange={() => handleChange(color)}
            />
            {color}
                        <br />

          </label>
        ))}
      </div>
    </div>
  );
};

export default ColorFilter;
