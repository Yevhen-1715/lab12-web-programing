import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getUser, loginUser } from "./utils/auth";
import "./LoginPage.css"; // ⬅️ ОЦЕГО НЕ ВИСТАЧАЛО

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (getUser()) {
      navigate("/");
    }
  }, [navigate]);

  const handleLogin = () => {
    loginUser(email);
    navigate("/");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>

        <p>
          No account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
