export default function Stats({ items }) {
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
          💼 You have {numOfItems} items on your list, and you already packed {numOfPackedItems} (
          {Math.trunc((numOfPackedItems / numOfItems) * 100)}
          %)
        </em>
      )}
    </footer>
  );
}
