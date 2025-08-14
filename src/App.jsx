import { useState } from "react";
import Logo from './Components/Logo';
import Form from './Components/Form';
import List from './Components/List';
import Stats from "./Components/Stats";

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

export default App;
