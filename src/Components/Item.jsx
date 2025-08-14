
export default function Item({ item, setItems }) {
  function handleDeleteItem(id) {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  }

  function handleUpdateItem(id) {
    setItems((prevItems) => prevItems.map((item) => (item.id === id ? { ...item, packed: !item.packed } : item)));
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