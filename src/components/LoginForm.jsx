import { useState } from "react";

function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!username || !password) {
      setError("Both fields are required!");
    } else {
      setError("Login Successful!");
    }
  };

  return (
    <div className="card">
      <h2>Login Form</h2>

      <form onSubmit={handleLogin}>
        <input
          className="input"
          type="text"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          className="input"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn" type="submit">
          Login
        </button>
      </form>

      {error && (
        <p className={error.includes("Successful") ? "success" : "error"}>
          {error}
        </p>
      )}
    </div>
  );
}

export default LoginForm;
