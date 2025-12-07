import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <h2>Counter</h2>
      <p className="number">{count}</p>
      <button className="btn" onClick={() => setCount(count + 1)}>
        Increase
      </button>
      <br />
      <button className="btn" onClick={() => setCount(count - 1)}>
        Decrease
      </button>
    </div>
  );
}

export default Counter;
