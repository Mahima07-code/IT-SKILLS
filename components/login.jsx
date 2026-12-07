import { useState } from 'react';
import React from "react";
import "./Login.css";

function Login() {
  return (
    <div className="login-container">

      {/* Left Login Section */}
      <div className="login-left">

        <div className="login-form">

          <h1>Login</h1>
          <p className="subtitle">
            Enter your Name
          </p>
          <form>
            <label htmlFor="name">Enter Your Name</label>
            <input type="text" id="name" name="name" required/>
          <div className="login-options">
              <label className="remember">
                <input type="checkbox" />
                Remember me
              </label>
             <a href="/forgot-password">
                Forgot Password?
              </a>
            </div>

            <button type="submit" className="login-btn">
              Login
            </button>
             <p className="signup-text">
              Don't have an account?
              <a href="/register">Register</a>
            </p>
          </form>
        </div>
      </div>
      
       {/* Right Welcome Section */}
      <div className="login-right">

        <div className="welcome-content">
          <h2>Welcome to</h2>
          <h1>student portal</h1>
          <p>Login to access your account</p>

          <div className="user-icon">
            <div className="user-head"></div>
            <div className="user-body"></div>
          </div>
        </div>

      </div>
    </div>
  );
}
export default Login;