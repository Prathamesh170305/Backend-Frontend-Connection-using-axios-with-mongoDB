import React, { useEffect, useState } from "react";
import { fetchItems, createItem } from "./services/api";

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    const data = await fetchItems();
    setItems(data);
  };

  const handleAddItem = async () => {
    const newItem = { name, price: parseInt(price) };
    await createItem(newItem);
    loadItems();
    setName("");
    setPrice("");
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Items List</h1>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} - ₹{item.price}
          </li>
        ))}
      </ul>

      <h2>Add Item</h2>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Price"
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <button onClick={handleAddItem}>Add</button>
    </div>
  );
}

export default App;
