import React, { useEffect, useState } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

export default function App() {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    async function fetchItems() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('/api/items');
        if (!res.ok) {
          throw new Error('Failed to load items');
        }
        const data = await res.json();
        if (active) {
          setItems(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Something went wrong');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchItems();
    return () => {
      active = false;
    };
  }, []);

  const handleAddItem = async (newItem) => {
    try {
      setError(null);
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newItem),
      });
      if (!res.ok) {
        throw new Error('Failed to add item');
      }
      const created = await res.json();
      setItems((prev) => [...prev, created]);
      return true;
    } catch (err) {
      setError(err.message || 'Failed to add item');
      return false;
    }
  };

  if (loading) {
    return (
      <div>
        <h1>Items</h1>
        <p role="status" data-testid="loading">
          Loading...
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1>Items</h1>
      {error && <p role="alert">Error: {error}</p>}
      <AddItemForm onAdd={handleAddItem} />
      <ItemList items={items} onSelect={setSelectedItem} />
      <ItemDetail item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}
