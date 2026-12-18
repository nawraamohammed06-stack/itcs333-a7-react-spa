import React from 'react';

export default function ItemDetail({ item, onClose }) {
  if (!item) return null;

  return (
    <section>
      <h2>{item.name}</h2>
      <p>Price: ${item.price}</p>
      <button type="button" onClick={onClose}>
        Back to list
      </button>
    </section>
  );
}
