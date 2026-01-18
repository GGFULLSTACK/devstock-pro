import { useEffect, useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";




export default function App() {
  const [logged, setLogged] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setLogged(!!token);
  }, []);

  function onLogin() {
    setLogged(true);
  }

  function onLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setLogged(false);
  }

  return logged ? (
    <Dashboard onLogout={onLogout} />
  ) : (
    <Login onLogin={onLogin} />
  );
}
