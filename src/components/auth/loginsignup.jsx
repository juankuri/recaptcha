import React, { useState } from "react";
import "./LoginSignup.css";
import Login from "./Login";
import Signup from "./Signup";

const LoginSignup = ({ onLoginSuccess }) => {
  const [action, setAction] = useState("Login");

  return (
    <div className="container">
      <div className="header">
        <div className="text">{action}</div>
        <div className="underline"></div>
      </div>

      {action === "Login" ? (
        <Login onLoginSuccess={onLoginSuccess} setAction={setAction} />
      ) : (
        <Signup setAction={setAction} />
      )}
    </div>
  );
};

export default LoginSignup;
