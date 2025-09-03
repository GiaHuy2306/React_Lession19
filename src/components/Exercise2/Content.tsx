import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext/ThemeContext";

const Content: React.FC = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <main style={{ padding: "20px" }}>
      <h2>Nội dung chính</h2>
      <p>
        Giao diện hiện tại:{" "}
        <b style={{ textTransform: "uppercase" }}>{theme}</b>
      </p>
    </main>
  );
};

export default Content;
