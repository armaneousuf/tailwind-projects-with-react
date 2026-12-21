import { useState } from "react";

export default function App() {
  const [items, setItems] = useState([
    "drink water",
    "read",
    "walk",
    "code",
    "write",
  ]);

  function deleteItem(itemToDelete) {
    setItems(items.filter((item) => item !== itemToDelete));
  }
  return (
    <div>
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
