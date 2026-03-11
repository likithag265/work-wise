"use client";

import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* ABOUT */}
        <div className="footer-col">
          <h2 className="footer-logo">Grow Wise Legacy</h2>
          <p className="footer-text">
            A modern blog platform sharing insights on productivity,
            wealth, lifestyle and personal growth.
          </p>

          <div className="socials">
            <a href="#"><Facebook size={20} /></a>
            <a href="#"><Twitter size={20} /></a>
            <a href="#"><Instagram size={20} /></a>
            <a href="#"><Linkedin size={20} /></a>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <Link href="/">Home  </Link><br />
          <Link href="/blog">Blog  </Link><br />
          <Link href="/categories">Categories  </Link><br />
          <Link href="/about">About</Link>
        </div>

        {/* NEWSLETTER */}
        {/* <div className="footer-col">
          <h3>Newsletter</h3>
          <p>Subscribe to get latest blog updates.</p>

          <div className="newsletter">
            <input placeholder="Enter email" />
            <button>Subscribe</button>
          </div>
        </div> */}

      </div>

      <div className="copyright">
        © 2026 Grow Wise Legacy. All rights reserved.
      </div>

      <style jsx>{`
        .footer {
          background: #0f172a;
          color: white;
          padding: 60px 40px 20px;
          margin-top: 80px;
        }

        .footer-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px,1fr));
          gap: 40px;
          max-width: 1200px;
          margin: auto;
        }

        .footer-logo {
          font-size: 24px;
          font-weight: bold;
          margin-bottom: 10px;
        }

        .footer-text {
          color: #cbd5e1;
          margin-bottom: 20px;
        }

        .footer-col h3 {
          margin-bottom: 15px;
        }

        .footer-col a {
          display: block;
          margin-bottom: 8px;
          color: #cbd5e1;
          text-decoration: none;
        }

        .footer-col a:hover {
          color: white;
        }

        .socials a {
          margin-right: 12px;
          background: #1e293b;
          padding: 8px;
          border-radius: 50%;
          display: inline-flex;
        }

        .newsletter {
          display: flex;
          margin-top: 10px;
        }

        .newsletter input {
          padding: 8px;
          border: none;
          outline: none;
          flex: 1;
        }

        .newsletter button {
          background: #6366f1;
          border: none;
          color: white;
          padding: 8px 14px;
          cursor: pointer;
        }

        .copyright {
          text-align: center;
          margin-top: 40px;
          color: #94a3b8;
          font-size: 14px;
        }
      `}</style>
    </footer>
  );
}