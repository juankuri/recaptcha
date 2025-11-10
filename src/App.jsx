import { useState } from "react";
import "./App.css";
import Signup from "./components/auth/signup";
import WelcomeScreen from "./components/welcome/WelcomeScreen";
// import Login from "./components/auth/login"; 

function App() {
  const [action, setAction] = useState("Welcome");

  return (
    <div className="App">
      {action === "Welcome" && <WelcomeScreen setAction={setAction} />}
      {action === "Signup" && <Signup setAction={setAction} />}
      {/* {action === "Login" && <Login setAction={setAction} />} */}
    </div>
  );
}

export default App;
