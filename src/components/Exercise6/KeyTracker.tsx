import React, { useEffect, useState } from "react";

const KeyTracker: React.FC = () => {
  const [keyPressed, setKeyPressed] = useState<string>("(Chưa nhấn phím nào)");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setKeyPressed(e.key);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
      <div>
        <h3 style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
        }}>Phím bạn vừa nhấn:</h3>
        <p
        style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "48px",
        fontWeight: "bold",
        fontFamily: "Arial, sans-serif",
      }}>{keyPressed}
      </p>
      
    </div>
  );
};

export default KeyTracker;
