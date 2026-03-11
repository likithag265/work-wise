import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Github } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  // Social media links from environment variables or defaults
  const socialLinks = [
    { 
      name: "Facebook", 
      icon: Facebook, 
      url: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || "https://facebook.com/growwiselegacy",
      aria: "Visit our Facebook page"
    },
    { 
      name: "Twitter", 
      icon: Twitter, 
      url: process.env.NEXT_PUBLIC_SOCIAL_TWITTER || "https://twitter.com/growwiselegacy",
      aria: "Visit our Twitter profile"
    },
    { 
      name: "Instagram", 
      icon: Instagram, 
      url: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || "https://instagram.com/growwiselegacy",
      aria: "Follow us on Instagram"
    },
    { 
      name: "LinkedIn", 
      icon: Linkedin, 
      url: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "https://linkedin.com/company/growwiselegacy",
      aria: "Connect with us on LinkedIn"
    },
    { 
      name: "GitHub", 
      icon: Github, 
      url: process.env.NEXT_PUBLIC_SOCIAL_GITHUB || "https://github.com/growwiselegacy",
      aria: "View our GitHub repositories"
    },
  ];

  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-primary">Grow Wise Legacy</h3>
            <p className="text-sm text-muted-foreground">
              Discover insights on personal growth, wealth, lifestyle, productivity, and tools. 
              Your journey to wisdom starts here.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a 
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={link.aria}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="sr-only">{link.name}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/categories/personal-growth" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Personal Growth
                </Link>
              </li>
              <li>
                <Link href="/categories/wealth" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Wealth
                </Link>
              </li>
              <li>
                <Link href="/categories/lifestyle" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Lifestyle
                </Link>
              </li>
              <li>
                <Link href="/categories/productivity" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Productivity
                </Link>
              </li>
              <li>
                <Link href="/categories/tools" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Tools
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy-policy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t text-center">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Grow Wise Legacy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
