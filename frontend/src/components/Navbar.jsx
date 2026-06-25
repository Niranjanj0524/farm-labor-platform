import { useState } from "react";
import { Link } from "react-router-dom";

import { FaBars, FaTimes } from "react-icons/fa";

import DropdownMenu from "./DropdownMenu";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const farmerLinks = [
    {
      name: "Register",
      path: "/farmer-register",
    },
    {
      name: "Login",
      path: "/farmer-login",
    },
  ];

  const laborLinks = [
    {
      name: "Register",
      path: "/labor-register",
    },
    {
      name: "Login",
      path: "/labor-login",
    },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex justify-between items-center h-20">

          {/* Logo */}

          <Link
            to="/"
            className="text-3xl font-bold text-green-700"
          >
            🌾 Farm Labor
          </Link>

          {/* Desktop Menu */}

          <div className="hidden md:flex items-center gap-8">

            <Link
              to="/"
              className="hover:text-green-700 font-medium"
            >
              Home
            </Link>

            <a
              href="#about"
              className="hover:text-green-700 font-medium"
            >
              About
            </a>

            <a
              href="#features"
              className="hover:text-green-700 font-medium"
            >
              Features
            </a>

            <DropdownMenu
              title="Farmer ▼"
              links={farmerLinks}
            />

            <DropdownMenu
              title="Labor ▼"
              links={laborLinks}
            />

          </div>

          {/* Mobile Button */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      {menuOpen && (

        <div className="md:hidden bg-white shadow-lg">

          <Link
            to="/"
            className="block px-6 py-3 border-b"
          >
            Home
          </Link>

          <a
            href="#about"
            className="block px-6 py-3 border-b"
          >
            About
          </a>

          <a
            href="#features"
            className="block px-6 py-3 border-b"
          >
            Features
          </a>

          <p className="px-6 pt-4 font-bold text-green-700">
            Farmer
          </p>

          <Link
            to="/farmer-register"
            className="block px-8 py-2"
          >
            Register
          </Link>

          <Link
            to="/farmer-login"
            className="block px-8 py-2 border-b"
          >
            Login
          </Link>

          <p className="px-6 pt-4 font-bold text-blue-700">
            Labor
          </p>

          <Link
            to="/labor-register"
            className="block px-8 py-2"
          >
            Register
          </Link>

          <Link
            to="/labor-login"
            className="block px-8 py-2"
          >
            Login
          </Link>

        </div>

      )}

    </nav>
  );
}

export default Navbar;