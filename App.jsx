import React, { useState, useEffect } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [feedback, setFeedback] = useState("");
  useEffect(() => {
    console.log("Component Loaded");
  }, []);
  const pageStyle = {
    backgroundColor: isDarkTheme ? "#222" : "#ffffff",
    color: isDarkTheme ? "#ffffff" : "#000000",
    minHeight: "100vh",
    padding: "20px",
    textAlign: "center",
  };
  return (
    <div style={pageStyle}>
      <h1>Student Interaction Panel</h1>
      <h2>{isLoggedIn ? "User Logged In" : "User Logged Out"}</h2>
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>

      <hr />
      <h2>Total Button Clicks: {clickCount}</h2>
      <button onClick={() => setClickCount(clickCount + 1)}>
        Click Me
      </button>

      <hr />
      <button onClick={() => setIsDarkTheme(!isDarkTheme)}>
        Switch to {isDarkTheme ? "Light" : "Dark"} Theme
      </button>

      <hr />
      <h2>Feedback</h2>
      <input
        type="text"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Enter your feedback"
      />
      <p>Live Feedback: {feedback}</p>
    </div>
  );
}

export default App;