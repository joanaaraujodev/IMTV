import { Link } from "react-router";
import { useState, useContext } from "react";
import logo from "../assets/logo.png";
import { ThemeContext } from "./ThemeContext";
import logoLightMode from "../assets/logoLightMode.png";

function NavBar() {
  const [active, setActive] = useState("movies");
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="navbar">
      <div className="main__favorites">
        <Link to="/favorites">
          <div className="favorites">
            <span>FAVORITES ❤️</span>
          </div>
        </Link>
      </div>
      <Link to="/movies">
        <div className="navbar__logo">
          <img
            src={theme === "dark" ? logo : logoLightMode}
            alt="logo"
            width={60}
          />
          <span
            style={{
              color: theme === "dark" ? "white" : "black",
              fontSize: "1rem",
              fontWeight: "600",
            }}
          >
            IMTV
          </span>
        </div>
      </Link>
      <button
        style={{
          background: "transparent",
          fontSize: "2rem",
        }}
        onClick={toggleTheme}
      >
        {theme === "light" ? "🌙 " : "☀️"}
      </button>

      <div className="navbar__buttons">
        <Link to="/movies">
          <button
            className="card"
            onClick={() => setActive("movies")}
            style={{
              border: "none",
              padding: "0.2rem 2rem",
              minHeight: "40px",
              backgroundColor: active === "movies" ? "red" : "",
              color:
                active === "movies"
                  ? "white"
                  : theme === "dark"
                  ? "white"
                  : "black",
            }}
          >
            <h1>MOVIES</h1>
          </button>
        </Link>
        <Link to="/tv">
          <button
            className="card"
            onClick={() => setActive("tv")}
            style={{
              border: "none",
              padding: "0.2rem 2rem",
              minHeight: "40px",
              backgroundColor: active === "tv" ? "red" : "",
              color: theme === "dark" ? "white" : "black",
              boxShadow:
                theme === "dark"
                  ? "0 2px 8px rgba(0, 0, 0, 0.2)"
                  : "0 2px 8px rgba(0, 0, 0, 0.1)",
            }}
          >
            <h1>TV</h1>
          </button>
        </Link>
      </div>
    </nav>
  );
}

export default NavBar;
