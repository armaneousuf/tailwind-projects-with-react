import { useState } from "react";

export default function App() {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState("");
  function deleteItem(id) {
    setItems(items.filter((item) => item.id !== id));
  }

  const addItem = () => {
    const name = newItem.trim();
    if (!name) return;
    setItems((prev) => [...prev, { id: crypto.randomUUID(), name }]);
    setNewItem("");
  };

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      addItem();
    }
  }
  return (
    <div className="inline-block">
      <input
        onChange={(e) => setNewItem(e.target.value)}
        onKeyDown={handleKeyDown}
        value={newItem}
        type="text"
        className="border border-white rounded-2xl p-2 ml-5"
      />
      <button
        className="p-5 m-5 bg-zinc-700 rounded-2xl cursor-pointer"
        onClick={() => addItem()}
      >
        Add habit
      </button>
      {items.map((item) => (
        <div
          key={item.id}
          className="relative inline-block m-5 bg-zinc-700 p-5 rounded-2xl text-xl"
        >
          <span>{item.name}</span>
          <button
            onClick={() => deleteItem(item.id)}
            className="absolute top-1 right-2 text-xs cursor-pointer"
          >
            X
          </button>
        </div>
      ))}
    </div>
  );
}
