import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full py-6 px-6 md:px-12 lg:px-20">
      <nav className="flex items-center justify-between max-w-7xl mx-auto">
        <Link to="/" className="flex items-center gap-3 group cursor-pointer">
          <div className="w-3 h-3 rounded-full bg-button-yellow transition-all duration-300 group-hover:scale-125 group-hover:rotate-180"></div>
          <span className="font-display text-lg font-semibold transition-all duration-300 group-hover:tracking-wider group-hover:text-button-yellow">ASMR</span>
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/resume" className="nav-link">
            Profile
          </Link>
          <span className="text-border">|</span>
          <Link to="/projects" className="nav-link">
            Projects
          </Link>
          <span className="text-border">|</span>
          <Link to="/contact" className="nav-link">
            Contact
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 py-4 border-t border-border animate-fade-in">
          <div className="flex flex-col gap-4">
            <Link 
              to="/resume" 
              className="nav-link px-4 py-2 hover:bg-secondary rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Profile
            </Link>
            <Link 
              to="/projects" 
              className="nav-link px-4 py-2 hover:bg-secondary rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Projects
            </Link>
            <Link 
              to="/contact" 
              className="nav-link px-4 py-2 hover:bg-secondary rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
