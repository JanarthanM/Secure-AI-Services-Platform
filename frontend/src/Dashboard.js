import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  const [data, setData] = useState("");
  const [username, setUsername] = useState("");

  useEffect(() => {

    const fetchData = async () => {

      try {

        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/");
          return;
        }

        const response = await axios.get(
          "http://localhost:8000/ai/predict",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setData(response.data.prediction);
        setUsername(response.data.user);

      } catch (err) {
        alert("Session expired");
        localStorage.removeItem("token");
        navigate("/");
      }
    };

    fetchData();

  }, [navigate]);


  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };


  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: 40,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>Secure AI Dashboard</h1>

        <button
          onClick={logout}
          style={{
            padding: "10px 20px",
            background: "red",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      <div
        style={{
          background: "white",
          color: "black",
          padding: 30,
          marginTop: 30,
          borderRadius: 12,
        }}
      >
        <h2>Welcome, {username}</h2>

        <h3>AI Prediction</h3>

        <p>{data}</p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: 20,
          marginTop: 30,
        }}
      >
        <div
          style={{
            background: "#1e293b",
            padding: 20,
            borderRadius: 10,
          }}
        >
          <h3>Security Status</h3>
          <p>JWT Authentication Enabled</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: 20,
            borderRadius: 10,
          }}
        >
          <h3>Database</h3>
          <p>PostgreSQL Connected</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: 20,
            borderRadius: 10,
          }}
        >
          <h3>Audit Logs</h3>
          <p>Request tracking active</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
