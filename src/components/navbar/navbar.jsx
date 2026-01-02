import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import staticText from '../../utils/staticText.json'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = staticText.navbar.navLinks;

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 flex-shrink-0">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-500 rounded-lg flex items-center justify-center">
              <svg
                className="w-6 h-6 md:w-7 md:h-7 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
              >
                {/* Construction barrier icon - horizontal bar with diagonal stripes */}
                <line x1="4" y1="8" x2="20" y2="8" strokeLinecap="round" />
                <line x1="4" y1="12" x2="20" y2="12" strokeLinecap="round" />
                <line x1="4" y1="16" x2="20" y2="16" strokeLinecap="round" />
                <line x1="6" y1="6" x2="6" y2="18" strokeLinecap="round" />
                <line x1="18" y1="6" x2="18" y2="18" strokeLinecap="round" />
                <line x1="7" y1="7" x2="17" y2="17" />
                <line x1="7" y1="17" x2="17" y2="7" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-bold text-navbarInactive leading-tight">
                {staticText.navbar.logo}
              </span>
              <span className="text-xs md:text-sm text-navbarInactive leading-tight">
                {staticText.navbar.logoDescription}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden 2xl:flex xl:flex lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-base md:text-lg font-medium transition-colors duration-200 ${
                  isActive(link.path)
                    ? "text-navbarActive"
                    : "text-navbarInactive hover:text-navbarActive"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="hidden 2xl:block xl:block lg:block">
              <Link
                to="/quote"
                className="bg-navbarButtonBackground text-white font-bold px-6 py-2.5 rounded-lg"
              >
                Get Quote
              </Link>
            </div>
          </div>

          {/* Get Quote Button - Desktop */}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="2xl:hidden xl:hidden lg:hidden p-2 rounded-md text-navbarInactive hover:text-navbarActive focus:outline-none focus:ring-2 focus:ring-navbarActive"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="2xl:hidden xl:hidden lg:hidden pb-4 border-t border-gray-200 mt-2">
            <div className="flex flex-col space-y-3 pt-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-base font-medium px-2 py-2 transition-colors duration-200 ${
                    isActive(link.path)
                      ? "text-orange-500"
                      : "text-gray-700 hover:text-orange-500"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/quote"
                onClick={() => setIsMenuOpen(false)}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-2.5 rounded-lg transition-colors duration-200 text-center mt-2"
              >
                Get Quote
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
