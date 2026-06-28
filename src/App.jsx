import { useState } from "react";
import Splash from "./pages/Splash";
import Onboarding from "./pages/Onboarding";
import Login from "./pages/Login";
import Home from "./pages/Home";

export default function App() {
  const [screen, setScreen] = useState("splash");

  const navigate = (to) => setScreen(to);

  const screens = {
    splash: <Splash onNext={() => navigate("onboarding")} />,
    onboarding: <Onboarding onNext={() => navigate("login")} />,
    login: <Login onNext={() => navigate("home")} />,
    home: <Home onLogout={() => navigate("splash")} />,
  };

  return (
    <div className="app-shell">
      <div className="phone-frame">
        <div className="screen-content">{screens[screen]}</div>
      </div>
    </div>
  );
}
