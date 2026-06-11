import { useState } from "react";

import Dashboard from "./Dashboard";
import Login from "./Login";

import "./style.css";

function App() {

  const [isLoggedIn, setIsLoggedIn] =
    useState(
      !!localStorage.getItem("userId")
    );

  return isLoggedIn ? (
    <Dashboard />
  ) : (
    <Login
      onLogin={() =>
        setIsLoggedIn(true)
      }
    />
  );
}

export default App;