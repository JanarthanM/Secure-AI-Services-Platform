import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const submit = async () => {

    try {

      const endpoint = isRegister
        ? "http://localhost:8000/auth/register"
        : "http://localhost:8000/auth/login";

      const response = await axios.post(endpoint, {
        username,
        password,
      });

      if (isRegister) {
        alert("Registration successful");
        setIsRegister(false);
        return;
      }

      localStorage.setItem(
        "token",
        response.data.access_token
      );

      navigate("/dashboard");

    } catch (err) {
      alert(
  err.response?.data?.detail || "Operation failed"
);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#0f172a",
      }}
    >
      <div
        style={{
          background: "white",
          padding: 40,
          borderRadius: 12,
          width: 350,
          boxShadow: "0px 0px 20px rgba(0,0,0,0.3)",
        }}
      >
        <h1 style={{ textAlign: "center" }}>
          Secure AI Platform
        </h1>

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            width: "100%",
            padding: 12,
            marginTop: 20,
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: 12,
            marginTop: 15,
          }}
        />

        <button
          onClick={submit}
          style={{
            width: "100%",
            padding: 12,
            marginTop: 20,
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
            fontSize: 16,
          }}
        >
          {isRegister ? "Register" : "Login"}
        </button>

        <p
          style={{
            marginTop: 20,
            textAlign: "center",
            cursor: "pointer",
            color: "#2563eb",
          }}
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister
            ? "Already have an account? Login"
            : "Create new account"}
        </p>
      </div>
    </div>
  );
}

export default Login;
