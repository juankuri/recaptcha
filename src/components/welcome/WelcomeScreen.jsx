import React from "react";
import "./WelcomeScreen.css";

const WelcomeScreen = ({ setAction }) => {
  return (
    <div className="welcome-container">
      <div className="welcome-card">
        <h1 className="welcome-title">Welcome</h1>
        {/* <p className="welcome-text">Sign up or login to continue</p> */}
        <button
          className="welcome-btn"
          onClick={() => setAction("Signup")}
        >
          Continue to Sign up
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;
