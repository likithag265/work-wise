"use client";

import Link from "next/link";
import { Youtube, Twitter, Instagram, Linkedin } from "lucide-react";

// Assuming we use Twitter icon for X, and we need a Pinterest icon, but lucide-react doesn't have Pinterest in older versions sometimes, let's check what's available or use a generic one if needed. Let's import what we can. Let's actually just use standard lucide icons or fallback to svg if needed. Lucide has twitter, instagram, youtube. For Pinterest we might need a custom svg or just not use one if it's missing, but let's try to import it. Lucide does not have Pinterest by default in some versions. Let's check. Actually, `lucide-react` does not have a `Pinterest` icon usually in standard bundle, but we will try. Wait, let's use a generic icon or SVG for Pinterest just in case it fails, or just omit it for a sec to test. Wait, the user specifically asked for Pinterest, Instagram, YouTube, X (Twitter).
// I will use `LucideIcon` Twitter, Instagram, Youtube. I'll provide an SVG for Pinterest.

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        <div className="quote-section">
          <p className="footer-quote">
            "Grow deliberately. Think independently. Build your legacy wisely."
          </p>
        </div>

        <div className="footer-links">
          <Link href="/about">About</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/tools">Tools</Link>
          <Link href="/resources">Resources</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/affiliate-disclosure">Affiliate Disclosure</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className="socials">
          {/* Pinterest Custom SVG */}
          <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" aria-label="Pinterest">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="12" x2="12" y2="22"></line>
              <path d="M12 22s-2-4-2-8a6 6 0 0 1 12 0c0 4-4 8-4 8"></path>
              <circle cx="12" cy="12" r="2"></circle>
            </svg>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={20} /></a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Youtube size={20} /></a>
          <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)"><Twitter size={20} /></a>
        </div>

        <div className="copyright">
          © {new Date().getFullYear()} Grow Wise Legacy. All rights reserved.
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: #0f172a;
          color: white;
          padding: 60px 20px 30px;
          margin-top: 80px;
          display: flex;
          justify-content: center;
        }

        .footer-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          max-width: 800px;
          width: 100%;
        }

        .quote-section {
          margin-bottom: 40px;
        }

        .footer-quote {
          font-size: 20px;
          font-weight: 500;
          color: #f8fafc;
          line-height: 1.5;
          font-style: italic;
        }

        .footer-links {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 20px 30px;
          margin-bottom: 40px;
        }

        .footer-links a {
          color: #cbd5e1;
          text-decoration: none;
          font-size: 15px;
          transition: color 0.3s;
        }

        .footer-links a:hover {
          color: white;
        }

        .socials {
          display: flex;
          gap: 15px;
          margin-bottom: 40px;
        }

        .socials a {
          background: #1e293b;
          padding: 10px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #cbd5e1;
          transition: all 0.3s;
        }

        .socials a:hover {
          color: white;
          background: #334155;
          transform: translateY(-2px);
        }

        .copyright {
          border-top: 1px solid #1e293b;
          padding-top: 20px;
          width: 100%;
          color: #64748b;
          font-size: 14px;
        }

        @media (max-width: 600px) {
          .footer-quote {
            font-size: 18px;
          }
          .footer-links {
            flex-direction: column;
            gap: 15px;
          }
        }
      `}</style>
    </footer>
  );
}