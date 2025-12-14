import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getUser, loginUser } from "./utils/auth";

const RegisterPage = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (getUser()) {
      navigate("/");
    }
  }, [navigate]);

  const handleRegister = () => {
    loginUser(email);
    navigate("/");
  };

  return (
    <div>
      <h2>Register</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={handleRegister}>Register</button>

      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
};

export default RegisterPage;
