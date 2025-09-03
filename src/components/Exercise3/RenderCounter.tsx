import React, { useState, useRef, useEffect } from "react";

const RenderCounter: React.FC = () => {
  const [value, setValue] = useState("");
  const renderCount = useRef(0);

  useEffect(() => {
    renderCount.current = renderCount.current + 1;
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>🔢 Component Render Counter</h2>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <p>Component đã render: {renderCount.current} lần</p>
    </div>
  );
};

export default RenderCounter;
