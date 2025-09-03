import React, { useState } from "react";

const RandomQuote: React.FC = () => {
  const quotes: string[] = [
    "Học, học nữa, học mãi.",
    "Thất bại là mẹ thành công.",
    "Không gì là không thể.",
    "Kiến tha lâu đầy tổ.",
    "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau.",
  ];

  const [quote, setQuote] = useState<string>("Nhấn nút để lấy câu nói!");

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "sans-serif" }}>
      <h2>Câu nói truyền cảm hứng hôm nay: </h2>
      <p style={{ fontSize: "20px", fontStyle: "italic", margin: "20px 0" }}>"{quote}"</p>
      <button
        onClick={getRandomQuote}
        style={{
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          backgroundColor: "#007BFF",
          color: "#fff",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Lấy câu nói mới
      </button>
    </div>
  );
};

export default RandomQuote;
