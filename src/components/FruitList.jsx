import { useState } from "react";

function FruitList() {
  const [fruits, setFruits] = useState(["Apple", "Banana", "Orange"]);
  const [newFruit, setNewFruit] = useState("");

  return (
    <div className="card">
      <h2>Fruit List</h2>

      <ul className="list">
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>

      <div className="row">
        <input
          className="input"
          type="text"
          placeholder="Add fruit"
          value={newFruit}
          onChange={(e) => setNewFruit(e.target.value)}
        />

        <button
          className="btn small"
          onClick={() => {
            if (newFruit.trim()) {
              setFruits([...fruits, newFruit]);
              setNewFruit("");
            }
          }}
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default FruitList;
