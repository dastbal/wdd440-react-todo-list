import { useState } from "react";

export default function NewTodoForm({ addTodo }) {
  const [newItem, setNewItem] = useState("");
  //** submit new todo item */
  const handlesubmit = (e) => {
    e.preventDefault();
    if (newItem === "") return;
    addTodo(newItem);
    setNewItem("");
  };
  return (
    <form onSubmit={handlesubmit} className="new-item-form">
      <div className="form-row">
        <label htmlFor="item-name">Item Name</label>
        <input
          type="text"
          id="item-name"
          name="item-name"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
        />
      </div>
      <button className="btn">Add</button>
    </form>
  );
}
