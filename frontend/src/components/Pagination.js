import React from 'react';

const btnStyle = {
  padding: '8px 16px',
  margin: '0 8px',
  background: '#1976d2',
  color: '#fff',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  fontWeight: 'bold',
  transition: 'background 0.2s',
};
const btnDisabled = {
  ...btnStyle,
  background: '#bdbdbd',
  cursor: 'not-allowed',
};

const Pagination = ({ page, hasNext, hasPrev, onNext, onPrev }) => (
  <div style={{ margin: '1em 0', textAlign: 'center' }}>
    <button style={hasPrev ? btnStyle : btnDisabled} onClick={onPrev} disabled={!hasPrev}>Previous</button>
    <span style={{ margin: '0 1em', fontWeight: 'bold' }}>Page {page}</span>
    <button style={hasNext ? btnStyle : btnDisabled} onClick={onNext} disabled={!hasNext}>Next</button>
  </div>
);

export default Pagination;
