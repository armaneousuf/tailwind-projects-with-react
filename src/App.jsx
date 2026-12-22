import { useState } from "react";

export default function App() {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState("");
  function deleteItem(itemToDelete) {
    setItems(items.filter((item) => item !== itemToDelete));
  }

  function addItem() {
    if (newItem.trim() === "") return;
    setItems((prevData) => [...prevData, newItem]);
    setNewItem("");
  }

  function handleKeyDown(e) {
    if(e.key === "Enter"){
      addItem()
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
      {items.map((item, index) => (
        <button
          className="m-5 bg-zinc-700 p-5 rounded-2xl text-xl relative"
          key={index}
        >
          {item}{" "}
          <div>
            <span
            onClick={() => deleteItem(item)}
            className="cursor-pointer absolute top-0 right-0 text-xs bg-zinc-900 w-full "
          >
            X
          </span>
          </div>
        </button>
      ))}
    </div>
  );
}
