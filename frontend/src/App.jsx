import { Link, Outlet, useLocation } from "react-router";
import "./App.css";
import { useEffect, useMemo, useState } from "react";

function App() {
  const [userId, setUserId] = useState("");
  const location = useLocation();
  const path = location.pathname;
  const spl = path.split("/");
  const active = spl[spl.length - 1];

  useEffect(() => {
    let user = localStorage.getItem("userId");
    if (!user) {
      user = crypto.randomUUID();
      localStorage.setItem("userId", user);
    }
    setUserId(user);
  }, []);
  const contextValue = useMemo(() => ({ userId }), [userId]);

  if (!userId) return null;

  return (
    <div className="app-container">
      <div className="side">
        <h2>Flashcards Generator</h2>
        <Link to={"/create"}>
          <h3 className={active === "create" ? "active" : ""}>Generate</h3>
        </Link>
        <Link to={"/collections/all"}>
          <h3 className={active === "all" || Number(active) ? "active" : ""}>
            My Flashcards
          </h3>
        </Link>
      </div>
      <main>
        <Outlet context={contextValue} />
      </main>
    </div>
  );
}

export default App;
