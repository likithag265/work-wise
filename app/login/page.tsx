"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function UserLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = () => {
    if (!email || !password) {
      alert("Enter email & password");
      return;
    }

    localStorage.setItem("user", email);
    router.push("/");
  };

  return (
    <div className="login-page">
      {/* LEFT SIDE */}
      <div className="login-left">
        <h1>Grow Wise Legacy</h1>
        <p>
          Discover powerful insights on productivity, wealth,
          lifestyle and personal growth.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="login-right">
        <div className="login-card">
          <h2>Welcome Back 👋</h2>

          <input
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            placeholder="Password"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleLogin}>Login</button>

          <p className="register-text">
            New user? <span onClick={() => router.push("/register")}>Create account</span>
          </p>
        </div>
      </div>

      <style jsx>{`
        .login-page {
          display: grid;
          grid-template-columns: 1fr 1fr;
          height: 100vh;
          font-family: Inter, sans-serif;
        }

        .login-left {
          background: linear-gradient(135deg,#6366f1,#06b6d4);
          color: white;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 80px;
        }

        .login-left h1 {
          font-size: 48px;
          margin-bottom: 20px;
        }

        .login-left p {
          font-size: 18px;
          opacity: 0.9;
        }

        .login-right {
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f8fafc;
        }

        .login-card {
          background: white;
          padding: 40px;
          width: 350px;
          border-radius: 16px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.1);
          display: flex;
          flex-direction: column;
          gap: 16px;
          animation: fadeUp 0.6s ease;
        }

        .login-card h2 {
          margin-bottom: 10px;
        }

        input {
          padding: 12px;
          border-radius: 8px;
          border: 1px solid #ddd;
          outline: none;
        }

        input:focus {
          border-color: #6366f1;
        }

        button {
          padding: 12px;
          border-radius: 8px;
          border: none;
          background: linear-gradient(90deg,#6366f1,#06b6d4);
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s;
        }

        button:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(99,102,241,0.4);
        }

        .register-text {
          font-size: 14px;
          text-align: center;
        }

        .register-text span {
          color: #6366f1;
          cursor: pointer;
          font-weight: 600;
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media(max-width:900px){
          .login-page {
            grid-template-columns: 1fr;
          }
          .login-left {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}