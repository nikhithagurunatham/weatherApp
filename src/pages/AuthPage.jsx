import React, { useState } from "react";
import "./AuthPage.css";

export default function AuthPage({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="auth-bg">
      <div className="auth-container">
        <h1>{isSignup ? "Sign Up" : "Sign In"}</h1>

        <form onSubmit={handleSubmit}>
          {isSignup && <input type="text" placeholder="Full Name" required />}
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />

          <button type="submit">
            {isSignup ? "Create Account" : "Login"}
          </button>
        </form>

        <p>
          {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
          <button
            type="button"
            className="switch-btn"
            onClick={() => setIsSignup((p) => !p)}
          >
            {isSignup ? "Sign In" : "Sign Up"}
          </button>
        </p>
      </div>
    </div>
  );
}
