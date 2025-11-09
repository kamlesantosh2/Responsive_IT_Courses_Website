import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-[#1a1a1a] to-[#2b1f1a] text-white py-20 px-6 md:px-12">
      {/* Top Section */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center">
        <div className="md:w-2/3">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight text-[#f3f2ee]">
            How can we help you? <br />
            Get in touch.
          </h1>
          <p className="mt-6 text-gray-400 text-lg md:w-3/4">
            We're here to help you start or boost your IT career! Have questions
            about our courses or enrollment? Reach out and let’s connect.
          </p>
        </div>

        <div className="mt-10 md:mt-0">
          <a
            href="#contact"
            className="inline-block bg-[#8b6f47] hover:bg-[#a98253] transition-all duration-300 text-white font-semibold px-8 py-4 rounded-xl shadow-lg"
          >
            Contact Us
          </a>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-[#3a2b24] mt-16 mb-10 opacity-50"></div>

      {/* Bottom Section */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Logo or Brand */}
        <div className="flex items-center space-x-3">
          <span className="text-2xl font-bold tracking-wide text-[#f5d29a]">
            IT<span className="text-[#c4a265]">Courses</span>Hub
          </span>
        </div>

        {/* Navigation Links */}
        <div className="flex space-x-6 text-gray-400 text-sm md:text-base">
          <a href="#courses" className="hover:text-[#f5d29a] transition">
            Courses
          </a>
          <a href="#about" className="hover:text-[#f5d29a] transition">
            About
          </a>
          <a href="#contact" className="hover:text-[#f5d29a] transition">
            Contact
          </a>
          <a href="#privacy" className="hover:text-[#f5d29a] transition">
            Privacy Policy
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex space-x-5 text-gray-400">
          <a href="#" aria-label="Facebook" className="hover:text-[#f5d29a]">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="#" aria-label="Instagram" className="hover:text-[#f5d29a]">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="#" aria-label="LinkedIn" className="hover:text-[#f5d29a]">
            <i className="fab fa-linkedin-in"></i>
          </a>
          <a href="#" aria-label="Twitter" className="hover:text-[#f5d29a]">
            <i className="fab fa-twitter"></i>
          </a>
        </div>
      </div>

      {/* Footer Note */}
      <div className="text-center text-gray-500 mt-12 text-sm">
        © {new Date().getFullYear()} ITCoursesHub. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
