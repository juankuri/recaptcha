import React, { useState } from "react";
import user_icon from "../assets/person.png";
import mail_icon from "../assets/mail.png";
import password_icon from "../assets/password.png";
import ReCAPTCHA from "react-google-recaptcha";
import Arrow_back from "../assets/arrow_back.png";
import "./loginsignup.css";

const Signup = ({ setAction }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [recaptchaToken, setRecaptchaToken] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(null);

  // const SITE_KEY = "6LensAIsAAAAAIR76HcOoG_vhu_Wk3ULmIQjRus";
  const SITE_KEY = "6LensAIsAAAAAIR76HcOoG_vhu_Wk3ULmIQjRusS";


  const handleSignup = async () => {
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (!username || !email || !password || !confirmPassword) {
      setError("Please fill in all fields");
      return;
    }

    if (!recaptchaToken) {
      setError("Please verify the reCAPTCHA");
      return;
    }

    if (error) {
      setMessage("");
    }

    try {
      const res = await fetch("http://localhost:8080/user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: username,
          lastname: "",
          email,
          password,
          active: true,
          recaptchaToken,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Signup failed");
        return;
      }

      console.log("Signup success:", data);
      setError("");
      setMessage("Account created successfully!");
      setRecaptchaToken(null);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Server error");
    }
  };

  const handleRecaptchaChange = (token) => {
    setRecaptchaToken(token);
    setError("");
  };

  return (
    <div className="container">
      <button className="back-container">
        <img
          src={Arrow_back}
          alt="Back to welcome screen"
          className="back-icon"
          onClick={() => setAction("Welcome")}
        />
      </button>

      <div className="header">
        <div className="text">Sign up</div>
        <div className="underline"></div>
      </div>

      <div className="inputs">
        <div className="txtfield">Username</div>
        <div className="input">
          <img src={user_icon} alt="user" />
          <input
            type="text"
            placeholder="Juanito11"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="txtfield">Email</div>
        <div className="input">
          <img src={mail_icon} alt="mail" />
          <input
            type="email"
            placeholder="juan@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="txtfield">Password</div>
        <div className="input">
          <img src={password_icon} alt="password" />
          <input
            type="password"
            placeholder="Juanito!123"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="txtfield">Confirm Password</div>
        <div className="input">
          <img src={password_icon} alt="password" />
          <input
            type="password"
            placeholder="Juanito!123"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <div className="recaptcha-container">
          <ReCAPTCHA sitekey={SITE_KEY} onChange={handleRecaptchaChange} />
        </div>
      </div>

      {error && (
        <div className="error" role="alert">
          {error}
        </div>
      )}
      {message && (
        <div className="message" role="status">
          {message}
        </div>
      )}

      <div className="submit-container">
        <button className="submit" onClick={handleSignup}>
          Sign Up
        </button>
      </div>
    </div>
  );
};

export default Signup;
