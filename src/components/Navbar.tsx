import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const scrollToSection = (id: string) => {
    if (typeof window !== 'undefined') {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else if (window.location.pathname !== '/') {
        // If we're not on the home page, navigate there first
        window.location.href = `/#${id}`;
        return;
      }
      setIsOpen(false); // Close mobile menu if open
    }
  };

  type NavItem = {
    name: string;
    path: string;
    onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  };

  const navItems: NavItem[] = [
    { 
      name: "Home", 
      path: "/",
      onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (location.pathname === "/") {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        setIsOpen(false);
      }
    },
    { 
      name: "Doctors", 
      path: "/doctors",
      onClick: () => setIsOpen(false)
    },
    { 
      name: "Services", 
      path: "/services",
      onClick: () => setIsOpen(false)
    },
    { 
      name: "About", 
      path: "#about",
      onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        scrollToSection('about');
      }
    },
    { 
      name: "Contact", 
      path: "/contact",
      onClick: () => setIsOpen(false)
    }
  ];

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 shadow-md py-2" : "bg-white/90 py-3"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
              NirogGyan
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={item.onClick}
                className={`font-medium transition-colors ${
                  isActive(item.path)
                    ? "text-blue-600"
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Button asChild className="ml-4 bg-blue-600 hover:bg-blue-700">
              <Link to="/doctors">Book Appointment</Link>
            </Button>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="container mx-auto px-4 py-3 space-y-3">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={(e) => {
                  if (item.onClick) {
                    item.onClick(e);
                  }
                  setIsOpen(false);
                }}
                className={`block w-full text-left py-2 px-4 rounded-md transition-colors ${
                  isActive(item.path)
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Button asChild className="w-full mt-2 bg-blue-600 hover:bg-blue-700">
              <Link to="/doctors" onClick={() => setIsOpen(false)}>
                Book Appointment
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
