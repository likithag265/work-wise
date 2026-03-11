'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

export default function PremiumHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  const pathname = usePathname();
  const { user, logout } = useAuth();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.pageYOffset > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setIsDarkMode(savedTheme === 'dark');
    
    if (savedTheme === 'dark') {
      document.body.classList.add('dark-mode');
    }
  }, []);

  // Toggle sidebar
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
    document.body.style.overflow = !isSidebarOpen ? 'hidden' : '';
  };

  // Toggle search
  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    if (!isSearchOpen) {
      setTimeout(() => {
        document.getElementById('searchInput')?.focus();
      }, 300);
    }
  };

  // Toggle theme
  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', newMode ? 'dark' : 'light');
  };

  // Handle search submit
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
      // Add your search logic here
      // router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  // Navigation links
  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/blog', label: 'Blog' },
    { href: '/categories', label: 'Categories' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <>
      {/* Premium Sticky Header */}
      <header 
        className={`premium-header ${isScrolled ? 'scrolled' : ''}`}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          zIndex: 1000,
          background: isScrolled 
            ? 'rgba(255, 255, 255, 0.85)' 
            : 'rgba(255, 255, 255, 0.8)',
          backdropFilter: isScrolled ? 'blur(20px)' : 'blur(0px)',
          borderBottom: isScrolled ? '1px solid #e5e7eb' : '1px solid transparent',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: isScrolled 
            ? '0 10px 15px -3px rgba(0, 0, 0, 0.1)' 
            : 'none',
        }}
      >
        {/* Animated Gradient Top Border */}
        <div 
          className="gradient-border"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '2px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            transform: isScrolled ? 'scaleX(1)' : 'scaleX(0)',
            transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        />

        {/* Header Container */}
        <div 
          className="header-container"
          style={{
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '0 40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: isScrolled ? '65px' : '80px',
            transition: 'height 0.3s ease',
          }}
        >
          {/* Left Section: Hamburger + Logo */}
          <div className="header-left" style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
            {/* Animated Hamburger */}
            <button
              onClick={toggleSidebar}
              className="hamburger-menu"
              aria-label="Toggle menu"
              style={{
                position: 'relative',
                width: '30px',
                height: '20px',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                zIndex: 1001,
              }}
            >
              <span 
                className="hamburger-line line-1"
                style={{
                  position: 'absolute',
                  width: '100%',
                  height: '2px',
                  background: '#1a1a1a',
                  borderRadius: '2px',
                  top: '0',
                  left: '0',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  transform: isSidebarOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none',
                }}
              />
              <span 
                className="hamburger-line line-2"
                style={{
                  position: 'absolute',
                  width: '100%',
                  height: '2px',
                  background: '#1a1a1a',
                  borderRadius: '2px',
                  top: '50%',
                  left: '0',
                  transform: 'translateY(-50%)',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  opacity: isSidebarOpen ? 0 : 1,
                }}
              />
              <span 
                className="hamburger-line line-3"
                style={{
                  position: 'absolute',
                  width: '100%',
                  height: '2px',
                  background: '#1a1a1a',
                  borderRadius: '2px',
                  bottom: '0',
                  left: '0',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  transform: isSidebarOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
                }}
              />
            </button>

            {/* Blog Logo */}
            <div className="blog-logo">
              <span 
                className="logo-text"
                style={{
                  fontSize: isScrolled ? '20px' : '22px',
                  fontWeight: 700,
                  color: '#1a1a1a',
                  letterSpacing: '-0.5px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                Grow Wise Legacy
              </span>
            </div>
          </div>

          {/* Center Section: Navigation */}
          <nav 
            className="header-nav"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 2,
            }}
          >
            <ul 
              className="nav-list"
              style={{
                display: 'flex',
                listStyle: 'none',
                gap: '40px',
              }}
            >
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`nav-link ${pathname === link.href ? 'active' : ''}`}
                    style={{
                      position: 'relative',
                      textDecoration: 'none',
                      color: pathname === link.href ? '#1a1a1a' : '#6b7280',
                      fontWeight: 500,
                      fontSize: '15px',
                      padding: '8px 0',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                  >
                    {link.label}
                    <span
                      style={{
                        content: '""',
                        position: 'absolute',
                        bottom: '0',
                        left: '0',
                        width: pathname === link.href ? '100%' : '0',
                        height: '2px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right Section: Search + Theme + Login */}
          <div className="header-right" style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, justifyContent: 'flex-end' }}>
            {/* Search Bar */}
            <div 
              className="search-container"
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <input
                type="text"
                id="searchInput"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onSubmit={handleSearchSubmit}
                placeholder="Search articles..."
                style={{
                  width: isSearchOpen ? '280px' : '0',
                  padding: isSearchOpen ? '10px 50px 10px 20px' : '0',
                  border: '2px solid #e5e7eb',
                  borderRadius: '30px',
                  fontSize: '14px',
                  background: '#ffffff',
                  color: '#1a1a1a',
                  opacity: isSearchOpen ? 1 : 0,
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  outline: 'none',
                }}
              />
              <button
                onClick={toggleSearch}
                className="search-btn"
                aria-label="Search"
                style={{
                  position: 'absolute',
                  right: '0',
                  width: '40px',
                  height: '40px',
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#6b7280',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </button>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label="Toggle theme"
              style={{
                width: '40px',
                height: '40px',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#6b7280',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: isDarkMode ? 'rotate(30deg)' : 'rotate(0deg)',
              }}
            >
              {isDarkMode ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="5" />
                  <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                </svg>
              )}
            </button>

            {/* Login Button or Profile Avatar */}
            {!user ? (
              <button
                onClick={() => window.location.href = '/admin/login'}
                className="login-btn"
                style={{
                  position: 'relative',
                  padding: '12px 32px',
                  background: '#1a1a1a',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '50px',
                  fontWeight: 600,
                  fontSize: '14px',
                  cursor: 'pointer',
                  overflow: 'hidden',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                }}
              >
                Login
              </button>
            ) : (
              <div className="profile-dropdown" style={{ position: 'relative' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    border: '2px solid #e5e7eb',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                >
                  <img
                    src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || 'User')}&background=1a1a1a&color=fff&size=128`}
                    alt="Profile"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={toggleSidebar}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0, 0, 0, 0.5)',
            backdropFilter: 'blur(4px)',
            zIndex: 998,
            animation: 'fadeIn 0.3s ease',
          }}
        />
      )}

      {/* Sliding Sidebar */}
      <aside
        className="sliding-sidebar"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '320px',
          height: '100vh',
          background: '#ffffff',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
          padding: '30px',
          transform: isSidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          zIndex: 999,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div 
          className="sidebar-header"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: '30px',
            borderBottom: '1px solid #e5e7eb',
          }}
        >
          <span 
            className="sidebar-logo"
            style={{
              fontSize: '20px',
              fontWeight: 700,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Grow Wise
          </span>
          <button
            onClick={toggleSidebar}
            className="close-sidebar"
            style={{
              width: '40px',
              height: '40px',
              border: 'none',
              background: '#f9fafb',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#1a1a1a',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <nav 
          className="sidebar-nav"
          style={{
            flex: 1,
            padding: '40px 0',
          }}
        >
          <ul className="sidebar-menu" style={{ listStyle: 'none' }}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`sidebar-link ${pathname === link.href ? 'active' : ''}`}
                  onClick={toggleSidebar}
                  style={{
                    display: 'block',
                    padding: '16px 20px',
                    color: pathname === link.href ? '#ffffff' : '#6b7280',
                    textDecoration: 'none',
                    borderRadius: '12px',
                    marginBottom: '8px',
                    fontWeight: 500,
                    fontSize: '16px',
                    background: pathname === link.href ? '#1a1a1a' : 'transparent',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div 
          className="sidebar-footer"
          style={{
            paddingTop: '20px',
            borderTop: '1px solid #e5e7eb',
          }}
        >
          {!user && (
            <button
              onClick={() => {
                toggleSidebar();
                window.location.href = '/admin/login';
              }}
              className="sidebar-login"
              style={{
                width: '100%',
                padding: '12px 32px',
                background: '#1a1a1a',
                color: '#ffffff',
                border: 'none',
                borderRadius: '50px',
                fontWeight: 600,
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              Login
            </button>
          )}
        </div>
      </aside>

      {/* Global CSS for animations */}
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .dark-mode {
          --bg-white: #111827;
          --bg-cream: #0f172a;
          --text-primary: #f9fafb;
          --text-secondary: #9ca3af;
          --border-color: #374151;
        }
      `}</style>
    </>
  );
}
