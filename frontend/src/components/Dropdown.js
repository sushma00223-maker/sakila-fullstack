import React from 'react';

const Dropdown = ({ options, value, onChange, labelKey = 'label', valueKey = 'value' }) => (
  <select value={value} onChange={e => onChange(e.target.value)}>
    <option value="">Select...</option>
    {options.map(opt => (
      <option key={opt[valueKey]} value={opt[valueKey]}>{opt[labelKey]}</option>
    ))}
  </select>
);

export default Dropdown;
