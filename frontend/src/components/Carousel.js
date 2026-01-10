import React from 'react';

const Carousel = ({ images }) => {
  // Placeholder: implement carousel logic later
  return (
    <div style={{ display: 'flex', overflowX: 'auto' }}>
      {images.map((img, idx) => (
        <img key={idx} src={img} alt='' style={{ height: 120, marginRight: 8 }} />
      ))}
    </div>
  );
};

export default Carousel;
