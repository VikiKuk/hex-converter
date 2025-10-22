import React, { useState } from 'react';
import HexInput from './HexInput';

export default function App({ color: initialColor }) {
  const [color, setColor] = useState(initialColor);
  const [isWarning, setIsWarning] = useState(false);
  const [result, setResult] = useState(convert(initialColor));

  function convert(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) return null;
    result.shift();
    return `rgb(${result.map((i) => parseInt(i, 16)).join(', ')})`;
  }

  function checkColor(color) {
    return /^#?([\da-f]{6})$/i.test(color);
  }

  function fixColor(color) {
    return color[0] === '#' ? color.slice(0, 7) : `#${color.slice(0, 6)}`;
  }

  function handleChange(value) {
    if (checkColor(value)) {
      const fixed = fixColor(value);
      setColor(fixed);
      setIsWarning(false);
      setResult(convert(fixed));
    } else {
      setIsWarning(true);
      setColor(fixColor(value));
      setResult('Ошибка!');
    }
  }

  const figureProps = isWarning
    ? { className: 'warning' }
    : { style: { backgroundColor: color } };

  return (
    <figure {...figureProps}>
      <HexInput value={color} onChange={handleChange} />
      <div className="message js-message">{result}</div>
    </figure>
  );
}