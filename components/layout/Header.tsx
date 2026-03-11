"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Header() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!search.trim()) return;

    router.push(`/search?q=${search}`);
    setSearch("");
  };

  return (
    <>
      {/* HEADER */}
      <header className="header">
        
        {/* LEFT */}
        <div className="left">
          <div
            className="hamburger"
            onClick={() => setIsSidebarOpen(true)}
          >
            ☰
          </div>
        </div>

        {/* CENTER LOGO */}
        <Link href="/" className="center-logo">
  <img
    src="https://via.placeholder.com/40"
    alt="logo"
    style={{ width: 40, height: 40 }}
  />
  <span>Grow Wise Legacy</span>
</Link>

        {/* RIGHT */}
        <div className="right">
          <form className="search" onSubmit={handleSearch}>
            <input
              placeholder="Search blogs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </form>

          <Link href="/login" className="login">
  Login
</Link>
        </div>
      </header>

      {/* SIDEBAR */}
      <aside className={`sidebar ${isSidebarOpen ? "show" : ""}`}>
        <button
          className="close"
          onClick={() => setIsSidebarOpen(false)}
        >
          ✕
        </button>

        <Link href="/" onClick={() => setIsSidebarOpen(false)}>Home</Link>
        <Link href="/blog" onClick={() => setIsSidebarOpen(false)}>Blog</Link>
        <Link href="/categories" onClick={() => setIsSidebarOpen(false)}>Categories</Link>
        <Link href="/about" onClick={() => setIsSidebarOpen(false)}>About</Link>
      </aside>

      {/* OVERLAY */}
      {isSidebarOpen && (
        <div
          className="overlay"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* STYLES */}
      <style jsx global>{`
        .header {
          position: sticky;
          top: 0;
          height: 70px;
          background: white;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 40px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.05);
          z-index: 1000;
        }

        .left {
          width: 120px;
        }

        .center-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 700;
          font-size: 20px;
          text-decoration: none;
          color: black;
        }

        .hamburger {
          font-size: 26px;
          cursor: pointer;
        }

        .right {
          width: 220px;
          display: flex;
          justify-content: flex-end;
          gap: 15px;
          align-items: center;
        }

        .search input {
          border: none;
          background: #f1f5f9;
          padding: 8px 14px;
          border-radius: 20px;
          outline: none;
          width: 140px;
        }

        .login {
          background: linear-gradient(90deg,#6366f1,#06b6d4);
          padding: 8px 20px;
          border-radius: 25px;
          color: white;
          text-decoration: none;
          font-weight: 600;
          transition: 0.3s;
        }

        .login:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 20px rgba(99,102,241,0.3);
        }

        .sidebar {
          position: fixed;
          left: -260px;
          top: 0;
          width: 260px;
          height: 100vh;
          background: #111;
          padding: 60px 30px;
          transition: 0.4s;
          z-index: 1002;
        }

        .sidebar.show {
          left: 0;
        }

        .sidebar a {
          display: block;
          color: white;
          margin-bottom: 20px;
          text-decoration: none;
          font-size: 18px;
        }

        .overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.4);
          z-index: 1001;
        }

        .close {
          position: absolute;
          top: 20px;
          right: 20px;
          background: none;
          border: none;
          color: white;
          font-size: 24px;
          cursor: pointer;
        }
      `}</style>
    </>
  );
}