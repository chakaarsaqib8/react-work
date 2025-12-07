import { useState } from "react";

function ToggleText() {
  const [showText, setShowText] = useState(true);

  return (
    <div className="card">
      <h2>Toggle Text</h2>
      <button className="btn" onClick={() => setShowText(!showText)}>
        {showText ? "Hide Text" : "Show Text"}
      </button>

      {showText && <p className="text">This is some toggleable text!</p>}
    </div>
  );
}

export default ToggleText;
