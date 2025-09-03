import React, { useReducer, useState } from "react";

interface State {
  loading: boolean;
  success: boolean;
  error: string | null;
}

// Kiểu action
type Action =
  | { type: "LOGIN_START" }
  | { type: "LOGIN_SUCCESS" }
  | { type: "LOGIN_ERROR"; payload: string }
  | { type: "RESET" };

function loginReducer(state: State, action: Action): State {
  switch (action.type) {
    case "LOGIN_START":
      return { loading: true, success: false, error: null };
    case "LOGIN_SUCCESS":
      return { loading: false, success: true, error: null };
    case "LOGIN_ERROR":
      return { loading: false, success: false, error: action.payload };
    case "RESET":
      return { loading: false, success: false, error: null };
    default:
      return state;
  }
}

const LoginForm: React.FC = () => {
  const [state, dispatch] = useReducer(loginReducer, {
    loading: false,
    success: false,
    error: null,
  });

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: "LOGIN_START" });

    setTimeout(() => {
      if (username === "admin" && password === "123") {
        dispatch({ type: "LOGIN_SUCCESS" });
      } else {
        dispatch({ type: "LOGIN_ERROR", payload: "Sai tên đăng nhập hoặc mật khẩu!" });
      }
    }, 1500);
  };

  return (
    <div
      style={{
        width: "300px",
        margin: "50px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2>👤 Đăng nhập</h2>
      <form onSubmit={handleLogin}>
        <div style={{ marginBottom: "15px", textAlign: "left" }}>
          <label>Tên người dùng</label>
          <input
            type="text"
            placeholder="Nhập tên..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{
              width: "93%",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #333",
              marginTop: "5px",
            }}
          />
        </div>
        <div style={{ marginBottom: "15px", textAlign: "left" }}>
          <label>Mật khẩu</label>
          <input
            type="password"
            placeholder="Nhập mật khẩu..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "93%",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #333",
              marginTop: "5px",
            }}
          />
        </div>
        <button
          type="submit"
          disabled={state.loading}
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#007BFF",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          Đăng nhập
        </button>
      </form>

      <div style={{ marginTop: "15px" }}>
        {state.loading && <p>⏳ Đang đăng nhập...</p>}
        {state.success && <p style={{ color: "green" }}>✅ Đăng nhập thành công!</p>}
        {state.error && <p style={{ color: "red" }}>❌ {state.error}</p>}
      </div>
    </div>
  );
};

export default LoginForm;
