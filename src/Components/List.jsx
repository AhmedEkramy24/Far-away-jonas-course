import { useState } from "react";
import Item from './Item';

export default function List({ items, setItems }) {
  const [sortBy, setSortBy] = useState("input");

  let sortedItems = [];

  if (sortBy === "input") sortedItems = items;
  if (sortBy === "description") sortedItems = items.slice().sort((a, b) => a.description.localeCompare(b.description));
  // ترتيب أبجدي بصمجها لحد ما ربنا يسهل و تفهمها
  if (sortBy === "packed") sortedItems = items.slice().sort((a, b) => Number(a.packed) - Number(b.packed));

  function handleDeleteList() {
    const confirmed = window.confirm("Are you sure you want to delete the list?");
    if (confirmed) setItems([]);
  }
  return (
    <>
      <div className="list">
        <ul>
          {sortedItems.map((item) => (
            <Item item={item} key={item.id} setItems={setItems} />
          ))}
        </ul>
        <div className="actions">
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="input">sort by input order</option>
            <option value="description">sort by input desription</option>
            <option value="packed">sort by input packed status</option>
          </select>
          <button onClick={() => handleDeleteList}>Clear List</button>
        </div>
      </div>
    </>
  );
}
