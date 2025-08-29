import { useState } from 'react';
import './App.css';

export default function ColorPicker() {
  const [selectedColor, setSelectedColor] = useState({ hex: null, name: null });
  const [focusedIndex, setFocusedIndex] = useState(null);

  const colors = [
    { name: 'Red', hex: '#FF0000' },
    { name: 'Yellow', hex: '#f7f728ff' },
    { name: 'Orange', hex: '#fd9904ff' },
    { name: 'Green', hex: '#02e102ff' },
    { name: 'Lightblue', hex: '#68f7f7ff' },
    { name: 'Magenta', hex: '#d371d3ff' },
  ];

  function handleClick(color) {
    setSelectedColor({ hex: color.hex, name: color.name });
  }

  function handleMouseEnter(colorHex) {
    setSelectedColor({ hex: colorHex });
  }

  function handleMouseLeave() {
    setSelectedColor({ hex: null });
  }

  function handleFocus(index) {
    setFocusedIndex(index);
  }

  function handleBlur() {
    setFocusedIndex(null);
  }

  function handleKeyDown(e, index) {
    if (e.key === 'Tab') {
      const someColor = colors[index];
      setSelectedColor({ hex: someColor.hex, name: someColor.name });
    }
  }

  return (
    <div className="color-picker">
      <h1>Color Picker</h1>
      <div className="color-list">
        {colors.map((color, index) => (
          <div
            key={index}
            className={`color-item ${focusedIndex === index ? 'focused' : ''}`}
            style={{ backgroundColor: color.hex }}
            onClick={() => handleClick(color)}
            onMouseEnter={() => handleMouseEnter(color.hex)}
            onMouseLeave={handleMouseLeave}
            onFocus={(e) => handleFocus(index)}
            onBlur={handleBlur}
            onKeyDown={(e) => handleKeyDown(e, index)}
            tabIndex={0}
          >
            {selectedColor.hex === color.hex && (
              <span className="color-code">
                {selectedColor.name || color.hex}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
