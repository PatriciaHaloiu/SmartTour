import React, { useState } from "react";
import "./Login.css";
import loginImage from "../assets/loginImage.jpg";
import { login } from "../services/authService";
import { useNavigate } from "react-router-dom";

const Login = () => {
  // State-uri pentru email, parola si mesaj de eroare
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Handler pentru trimiterea formularului
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // Apeleaza serviciul de login
      const response = await login(email, password);
      const { token, user } = response.data;

      // Salveaza tokenul si userul in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      // Redirecteaza catre dashboard
      window.location.href = "/dashboard";
    } catch (err) {
      // Afiseaza eroarea din raspuns, daca exista
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="login-container">
      {/* Formular de autentificare */}
      <div className="login-form">
        <h1>Welcome back</h1>
        <p>Please enter your details</p>

        {/* Afisare mesaj eroare daca exista */}
        {error && <p className="error-message">{error}</p>}

        <form onSubmit={handleSubmit}>
          <label>Email address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="options">
            <label className="checkbox-label">
              Remember
              <input type="checkbox" />
            </label>
            <a href="/forgot-password">Forgot password?</a>
          </div>

          <button type="submit" className="sign-in">Login</button>
        </form>

        <p className="create-account">
          Don’t have an account?{" "}
          <button className="create-btn" onClick={() => navigate("/register")}>
            Create one here
          </button>
        </p>
      </div>

      {/* Imagine vizuala laterala */}
      <div className="login-image">
        <img src={loginImage} alt="Login visual" />
      </div>
    </div>
  );
};

export default Login;
