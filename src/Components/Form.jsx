import { useState } from 'react';

export default function Form({ setItems }) {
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
      <select name="nums" value={quantity} onChange={(e) => setQuantity(e.target.value)}>
        {[...Array(20)].map((_, index) => (
          <option key={index} value={index + 1}>
            {index + 1}
          </option>
        ))}
      </select>
      <input type="text" placeholder="item..." value={description} onChange={(e) => setDescription(e.target.value)} />
      <button>Add</button>
    </form>
  );
}
