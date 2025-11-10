import React, { useState } from "react";
import mail_icon from "../assets/mail.png";
import password_icon from "../assets/password.png";
import "./loginsignup.css";

const Login = ({ onLoginSuccess, setAction }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    // Validación básica de campos vacíos
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:8080/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ email, password }),
      });

      const text = await res.text();

      if (!res.ok) {
        setError(text || "Login failed");
        return;
      }

      console.log("Backend response:", text);
      setError("");
      onLoginSuccess(email); // Llama al callback para indicar login exitoso
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Server error");
    }
  };

  return (
    <>
      <div className="inputs">
        <div className="txtfield">Email</div>
        <div className="input">
          <img src={mail_icon} alt="email icon" />
          <input
            type="email"
            placeholder="juan@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="txtfield">Password</div>
        <div className="input" id="password-field">
          <img src={password_icon} alt="password icon" />
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="links-container">
          <div className="link-forgot-password">
            Lost your password? <span>Click Here!</span>
          </div>

          <div className="underline" id="underline-login"></div>

          <div className="link" onClick={() => setAction("Signup")}>
            You don’t have an account yet? <span>Click here!</span>
          </div>
        </div>
      </div>

      {error && <div className="error" role="alert">{error}</div>}

      <div className="submit-container">
        <button className="submit" onClick={handleLogin}>
          Login
        </button>
      </div>
    </>
  );
};

export default Login;
