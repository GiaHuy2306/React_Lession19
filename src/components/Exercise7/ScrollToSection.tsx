import React, { useRef } from "react";

const ScrollToSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = () => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      <div
        style={{
          backgroundColor: "#007BFF",
          color: "#fff",
          padding: "60px 20px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "36px", marginBottom: "20px" }}>
          🧭 Cuộn tới nội dung
        </h1>
        <button
          onClick={handleScroll}
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            fontWeight: "bold",
            borderRadius: "6px",
            border: "1px solid #004a99",
            backgroundColor: "#fff",
            color: "#007BFF",
            cursor: "pointer",
          }}
        >
          Đi tới phần nội dung
        </button>
      </div>

      <div style={{ padding: "40px 20px", backgroundColor: "#f4f4f4" }}>
        <p>Đây là nội dung giả lập để tạo khoảng cách cho trang...</p>
        <p>Bạn có thể thêm nhiều đoạn như thế này để tăng chiều dài.</p>
        <p>Cuộn trang sẽ mượt mà hơn khi có nhiều nội dung.</p>
      </div>

      <div
        ref={sectionRef}
        style={{
          height: "300px",
          margin: "40px 20px",
          backgroundColor: "#e6f7ff",
          border: "2px dashed #007BFF",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "24px",
          fontWeight: "bold",
        }}
      >
        🎯 Đây là phần mục tiêu
      </div>

      <div style={{ padding: "40px 20px" }}>
        <p>Nội dung dưới phần mục tiêu...</p>
        <p>Có thể thêm nhiều đoạn nữa để trang dài hơn.</p>
      </div>
    </div>
  );
};

export default ScrollToSection;
