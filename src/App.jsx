import { useState } from "react";

function App() {
  const [items, setItems] = useState([]);
  return (
    <div className="app">
      <Logo />
      <Form setItems={setItems} />
      <List items={items} setItems={setItems} />
      <Stats items={items} />
    </div>
  );
}

function Logo() {
  return <h1>🏝 Far Away 💼</h1>;
}

function Form({ setItems }) {
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();
    const itemList = {
      description,
      quantity,
      packed: false,
      id: Date.now(),
    };
    setItems((prevItems) => [...prevItems, itemList]);
    setDescription("");
    setQuantity(1);
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>what do you need for your 😍 trip ?</h3>
      <select
        name="nums"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      >
        {[...Array(20)].map((_, index) => (
          <option key={index} value={index + 1}>
            {index + 1}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="item..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button>Add</button>
    </form>
  );
}

function List({ items, setItems }) {
  const [sortBy, setSortBy] = useState("input");

  let sortedItems = [];

  if (sortBy === "input") sortedItems = items;
  if (sortBy === "discription") sortedItems = items;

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
            <option value="desription">sort by input desription</option>
            <option value="packed">sort by input packed status</option>
          </select>
        </div>
      </div>
    </>
  );
}

function Item({ item, setItems }) {
  function handleDeleteItem(id) {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  }

  function handleUpdateItem(id) {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }

  return (
    <li>
      <input type="checkbox" onChange={() => handleUpdateItem(item.id)} />
      <span style={item.packed ? { textDecoration: "line-through" } : {}}>
        {item.quantity} {item.description}
      </span>
      <button onClick={() => handleDeleteItem(item.id)}>❌</button>
    </li>
  );
}

function Stats({ items }) {
  const numOfItems = items.length;

  if (numOfItems === 0) {
    return <p className="stats">Start adding items to your packing list ✨ </p>;
  }

  const numOfPackedItems = items.filter((item) => item.packed).length;

  return (
    <footer className="stats">
      {numOfItems === numOfPackedItems ? (
        <em>You got everything! ready to go! 🏖️</em>
      ) : (
        <em>
          💼 You have {numOfItems} items on your list, and you already packed
          {numOfPackedItems}({Math.trunc((numOfPackedItems / numOfItems) * 100)}
          %)
        </em>
      )}
    </footer>
  );
}

export default App;
