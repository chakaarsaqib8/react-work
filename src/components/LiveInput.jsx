import { useState } from "react";

function LiveInput() {
  const [liveText, setLiveText] = useState("");

  return (
    <div className="card">
      <h2>Live Input</h2>

      <input
        className="input"
        type="text"
        placeholder="Type something..."
        onChange={(e) => setLiveText(e.target.value)}
      />

      <p className="text">Live Text: {liveText}</p>
    </div>
  );
}

export default LiveInput;
