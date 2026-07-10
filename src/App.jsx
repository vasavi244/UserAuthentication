import { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const checkLogin = () => {
    if (username === "vasavi" && password === "12345") {
      setMessage("Login Successful");
    } else {
      setMessage("Invalid Username or Password");
    }
  };

  return (
    <div
      style={{
        width: "300px",
        margin: "100px auto",
        padding: "20px",
        border: "1px solid black",
        borderRadius: "10px",
        textAlign: "center",
      }}
    >
      <h2>User Authentication</h2>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{
          width: "90%",
          padding: "8px",
          margin: "10px",
        }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{
          width: "90%",
          padding: "8px",
          margin: "10px",
        }}
      />

      <button
        onClick={checkLogin}
        style={{
          padding: "10px 20px",
          backgroundColor: "black",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Login
      </button>

      <p>{message}</p>
    </div>
  );
}

export default App;