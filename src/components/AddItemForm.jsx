import React, { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = name.trim();

    if (!trimmedName) {
      setFormError('Item name is required.');
      return;
    }

    setFormError('');
    const newItem = {
      name: trimmedName,
      price: price ? Number(price) : 0,
    };

    const success = await onAdd(newItem);
    if (success) {
      setName('');
      setPrice('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add New Item</h3>
      <div>
        <label htmlFor="item-name">Name</label>
        <input
          id="item-name"
          type="text"
          placeholder="Item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="item-price">Cost</label>
        <input
          id="item-price"
          type="number"
          step="0.01"
          placeholder="Cost"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </div>
      {formError && <p role="alert">{formError}</p>}
      <button type="submit">Add Item</button>
    </form>
  );
}