import React, { useState, useEffect } from "react";

const SimpleForm: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");

  useEffect(() => {
    if (!name.trim()) {
      setNameError("Trường này là bắt buộc");
    } else {
      setNameError("");
    }
  }, [name]);

  useEffect(() => {
    if (!email.trim()) {
      setEmailError("Trường này là bắt buộc");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("Email không hợp lệ");
    } else {
      setEmailError("");
    }
  }, [email]);

  const isFormValid = !nameError && !emailError && name && email;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      alert("Gửi thành công!");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px" }}>
      <h2>📋 Đăng ký thông tin </h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "12px" }}>
          <label>Họ tên:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ display: "block", width: "100%", padding: "6px", background: "#282828ff", color: "white" }}
            placeholder="Nhập họ tên..."
          />
          {nameError && <p style={{ color: "red" }}>{nameError}</p>}
        </div>

        <div style={{ marginBottom: "12px" }}>
          <label>Email:</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ display: "block", width: "100%", padding: "6px", background: "#282828ff", color: "white" }}
            placeholder="example@gmail.com"
          />
          {emailError && <p style={{ color: "red" }}>{emailError}</p>}
        </div>

        <button style={{background: "rgba(69, 183, 239, 1)"}} type="submit" disabled={!isFormValid}>
          Gửi
        </button>
      </form>
    </div>
  );
};

export default SimpleForm;
