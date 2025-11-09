import React, { useState } from "react";
import { Link } from "react-router-dom";

const Novbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Function to close mobile menu when link clicked
  const handleLinkClick = () => setMobileMenuOpen(false);

  return (
    <header className="bg-gray-900">
      <nav
        aria-label="Global"
        className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
      >
        {/* Logo Section */}
        <div className="flex lg:flex-1 items-center gap-2">
          <Link to="/" className="flex items-center gap-2" onClick={handleLinkClick}>
            <img
              src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
              alt="ITCourses Logo"
              className="h-8 w-auto"
            />
            <span className="text-white text-xl font-bold tracking-tight">
              <span className="text-indigo-400">IT Courses</span>
            </span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-400 hover:text-white"
          >
            <span className="sr-only">Open main menu</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
              className="size-6"
            >
              <path
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex lg:gap-x-12">
          <Link to="/" className="text-sm font-semibold text-white hover:text-indigo-400">
            Home
          </Link>
          <Link to="/courses" className="text-sm font-semibold text-white hover:text-indigo-400">
            Courses
          </Link>
          <Link to="/mentors" className="text-sm font-semibold text-white hover:text-indigo-400">
            Mentors
          </Link>
          <Link to="/blog" className="text-sm font-semibold text-white hover:text-indigo-400">
            Blog
          </Link>
          <Link to="/about" className="text-sm font-semibold text-white hover:text-indigo-400">
            About Us
          </Link>
        </div>

        {/* Login Button */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <Link to="/login" className="text-sm font-semibold text-white hover:text-indigo-400">
            Sign In <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 z-10 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          ></div>

          <div className="fixed inset-y-0 right-0 z-20 w-full max-w-sm bg-gray-900 p-6 sm:ring-1 sm:ring-gray-700">
            <div className="flex items-center justify-between">
              <Link to="/" className="flex items-center gap-2" onClick={handleLinkClick}>
                <img
                  src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                  alt="ITCourses Logo"
                  className="h-8 w-auto"
                />
                <span className="text-white text-lg font-bold tracking-tight">
                  IT<span className="text-indigo-400">Courses</span>
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="-m-2.5 rounded-md p-2.5 text-gray-400 hover:text-white"
              >
                <span className="sr-only">Close menu</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                  className="size-6"
                >
                  <path
                    d="M6 18 18 6M6 6l12 12"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            {/* Mobile Menu Links */}
            <div className="mt-6 space-y-4">
              <Link to="/" onClick={handleLinkClick} className="block text-base font-semibold text-white hover:text-indigo-400">
                Home
              </Link>
              <Link to="/courses" onClick={handleLinkClick} className="block text-base font-semibold text-white hover:text-indigo-400">
                Courses
              </Link>
              <Link to="/mentors" onClick={handleLinkClick} className="block text-base font-semibold text-white hover:text-indigo-400">
                Mentors
              </Link>
              <Link to="/blog" onClick={handleLinkClick} className="block text-base font-semibold text-white hover:text-indigo-400">
                Blog
              </Link>
              <Link to="/about" onClick={handleLinkClick} className="block text-base font-semibold text-white hover:text-indigo-400">
                About Us
              </Link>
            </div>

            <div className="mt-6">
              <Link
                to="/login"
                onClick={handleLinkClick}
                className="block rounded-md bg-indigo-500 px-4 py-2 text-center text-sm font-semibold text-white shadow hover:bg-indigo-400"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Novbar;
