import { useState } from "react";

export default function App() {
  const [items, setItems] = useState([
    "drink water",
    "read",
    "walk",
    "code",
    "write",
  ]);
  const [newItem, setNewItem] = useState("");
  console.log(newItem)
  function deleteItem(itemToDelete) {
    setItems(items.filter((item) => item !== itemToDelete));
  }
  return (
    <div className="inline-block">
      <input
        onChange={(e) => setNewItem(e.target.value)}
        value={newItem}
        type="text"
        className="border border-white rounded-2xl p-2 ml-5"
      />
      <button className="p-5 m-5 bg-zinc-700 rounded-2xl cursor-pointer">Add habit</button>
      {items.map((item, index) => (
        <button
          className="m-5 bg-zinc-700 p-5 rounded-2xl text-xl relative"
          key={index}
        >
          {item}{" "}
          <span
            onClick={() => deleteItem(item)}
            className="cursor-pointer absolute top-0 text-xs"
          >
            X
          </span>
        </button>
      ))}
    </div>
  );
}
