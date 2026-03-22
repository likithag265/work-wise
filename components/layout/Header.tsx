"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Moon, Sun, Menu, X } from "lucide-react";
import { useTheme } from "next-themes";

export default function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  
  const { theme, setTheme } = useTheme();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery("");
      setMobileMenu(false);
    }
  };

  return (
    <>
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        
        {/* LEFT COMPONENT */}
        <Link href="/" className="logo">
          <img src="/logo.png" alt="Grow Wise Legacy Logo" />
          <span>Grow Wise Legacy</span>
        </Link>

        {/* CENTER / RIGHT MENU */}
        <nav className={`nav-links ${mobileMenu ? "show" : ""}`}>
          <Link href="/blog" onClick={() => setMobileMenu(false)}>Blog</Link>
          <Link href="/category/personal-growth" onClick={() => setMobileMenu(false)}>Personal Growth</Link>
          <Link href="/category/wealth" onClick={() => setMobileMenu(false)}>Wealth</Link>
          <Link href="/category/lifestyle" onClick={() => setMobileMenu(false)}>Lifestyle</Link>
          <Link href="/tools" onClick={() => setMobileMenu(false)}>Tools</Link>
          <Link href="/guides" onClick={() => setMobileMenu(false)}>Guides</Link>
          <Link href="/about" onClick={() => setMobileMenu(false)}>About</Link>
          
          {/* Mobile Search - Visible only in mobile menu */}
          <div className="mobile-search-container lg:hidden mt-4 w-full">
            <form onSubmit={handleSearchSubmit} className="flex relative w-full">
              <input
                type="text"
                placeholder="Search..."
                className="w-full px-4 py-2 pr-10 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="absolute right-3 top-2.5 text-gray-400 hover:text-indigo-500">
                <Search size={16} />
              </button>
            </form>
          </div>
        </nav>

        {/* RIGHT ICONS & MOBILE TOGGLE */}
        <div className="right-tools">
          <button 
            className="icon-btn hidden lg:flex" 
            aria-label="Search" 
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <Search size={20} />
          </button>
          
          {mounted && (
            <button 
              className="icon-btn" 
              aria-label="Toggle Dark Mode"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          )}
          
          <button
            className="mobile-toggle"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle Mobile Menu"
          >
            {mobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* SEARCH OVERLAY (DESKTOP) */}
        {searchOpen && (
          <div className="search-overlay">
            <form onSubmit={handleSearchSubmit} className="search-form">
              <input
                ref={searchInputRef}
                type="text"
                placeholder="What are you looking for?"
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="search-submit">
                <Search size={24} />
              </button>
              <button 
                type="button" 
                className="search-close" 
                onClick={() => setSearchOpen(false)}
              >
                <X size={24} />
              </button>
            </form>
          </div>
        )}
      </header>

      <style jsx global>{`
        /* HEADER CONTAINER */
        .header {
          position: sticky;
          top: 0;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 40px;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          background: rgba(255, 255, 255, 0.7);
          transition: all 0.3s ease;
          z-index: 1000;
          border-bottom: 1px solid transparent;
        }

        .dark .header {
          background: rgba(15, 23, 42, 0.7);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .header.scrolled {
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
          background: rgba(255, 255, 255, 0.85);
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }

        .dark .header.scrolled {
          background: rgba(15, 23, 42, 0.85);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
        }

        /* LOGO / BRAND */
        .logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 700;
          font-size: 18px;
          text-decoration: none;
          color: #0f172a;
          letter-spacing: -0.5px;
          transition: 0.3s;
        }

        .dark .logo {
          color: #f8fafc;
        }

        .logo img {
          width: 32px;
          height: 32px;
          object-fit: contain;
        }

        /* NAVIGATION LINKS */
        .nav-links {
          display: flex;
          gap: 28px;
          font-weight: 500;
          font-size: 15px;
          align-items: center;
        }

        .nav-links a {
          text-decoration: none;
          color: #475569;
          transition: color 0.2s ease;
          position: relative;
        }

        .dark .nav-links a {
          color: #94a3b8;
        }

        .nav-links a:hover {
          color: #0f172a;
        }

        .dark .nav-links a:hover {
          color: #f8fafc;
        }

        /* TOOL ICONS (Search, Moon) */
        .right-tools {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .icon-btn {
          background: transparent;
          border: none;
          cursor: pointer;
          color: #475569;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          transition: all 0.2s;
        }

        .dark .icon-btn {
          color: #94a3b8;
        }

        .icon-btn:hover {
          background: #f1f5f9;
          color: #0f172a;
        }

        .dark .icon-btn:hover {
          background: #1e293b;
          color: #f8fafc;
        }

        .mobile-toggle {
          display: none;
          background: transparent;
          border: none;
          cursor: pointer;
          color: #0f172a;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
        }

        .dark .mobile-toggle {
          color: #f8fafc;
        }

        /* SEARCH OVERLAY */
        .search-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: white;
          display: flex;
          align-items: center;
          padding: 0 40px;
          z-index: 1001;
          animation: slideDown 0.3s ease forwards;
        }

        .dark .search-overlay {
          background: #0f172a;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .search-form {
          width: 100%;
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          position: relative;
        }

        .search-input {
          width: 100%;
          border: none;
          border-bottom: 2px solid #e2e8f0;
          background: transparent;
          padding: 10px 40px 10px 10px;
          font-size: 20px;
          outline: none;
          color: #0f172a;
          transition: border-color 0.3s;
        }

        .dark .search-input {
          color: #f8fafc;
          border-bottom-color: #334155;
        }

        .search-input:focus {
          border-bottom-color: #6366f1;
        }

        .search-submit {
          position: absolute;
          right: 40px;
          background: none;
          border: none;
          color: #64748b;
          cursor: pointer;
          transition: color 0.3s;
        }

        .search-submit:hover {
          color: #6366f1;
        }

        .search-close {
          position: absolute;
          right: 0;
          background: none;
          border: none;
          color: #64748b;
          cursor: pointer;
        }

        .search-close:hover {
          color: #ef4444;
        }

        /* MOBILE RESPONSIVE */
        @media (max-width: 1024px) {
          .nav-links {
            gap: 20px;
            font-size: 14px;
          }
          .lg\\:hidden {
            display: block;
          }
          .hidden.lg\\:flex {
            display: none;
          }
        }

        @media (min-width: 1025px) {
          .lg\\:hidden {
            display: none;
          }
        }

        @media (max-width: 850px) {
          .header {
            padding: 0 20px;
          }

          .nav-links {
            position: fixed;
            top: 64px;
            left: 0;
            width: 100%;
            height: calc(100vh - 64px);
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(10px);
            flex-direction: column;
            align-items: flex-start;
            gap: 0;
            padding: 20px 0;
            transform: translateY(-100%);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease-in-out;
            overflow-y: auto;
          }

          .dark .nav-links {
            background: rgba(15, 23, 42, 0.98);
          }

          .nav-links.show {
            transform: translateY(0);
            opacity: 1;
            visibility: visible;
          }

          .nav-links a {
            font-size: 18px;
            width: 100%;
            padding: 18px 30px;
            border-bottom: 1px solid #f1f5f9;
          }

          .dark .nav-links a {
            border-bottom-color: #1e293b;
          }

          .nav-links a:hover {
            background: #f8fafc;
          }

          .dark .nav-links a:hover {
            background: #1e293b;
          }

          .mobile-toggle {
            display: flex;
          }
          
          .mobile-search-container {
            padding: 10px 30px;
          }
        }
      `}</style>
    </>
  );
}