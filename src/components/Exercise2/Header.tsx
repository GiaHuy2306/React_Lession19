import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

const Header: React.FC = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header
      style={{
        padding: "10px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h1>My App</h1>
      <button onClick={toggleTheme}>
        Đổi sang {theme === "light" ? "Dark" : "Light"}
      </button>
    </header>
  );
};

export default Header;
