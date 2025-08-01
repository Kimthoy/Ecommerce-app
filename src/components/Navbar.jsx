import React from "react";
import { FaUser, FaShoppingCart, FaSearch } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-3">
      <div className="container">
        {/* Logo */}
        <a
          className="navbar-brand fw-bold"
          href="/"
          style={{ color: "#7d28c4" }}
        >
          wayfair
        </a>

        {/* Search */}
        <div className="d-flex flex-grow-1 mx-3">
          <input
            className="form-control"
            type="search"
            placeholder="Find anything home..."
          />
          <button className="btn btn-primary">
            <FaSearch />
          </button>
        </div>

        {/* Right icons */}
        <div className="d-flex gap-3 align-items-center">
          <a href="/signin" className="text-dark text-decoration-none">
            <FaUser /> Sign In
          </a>
          <a href="/cart" className="text-dark text-decoration-none">
            <FaShoppingCart /> Cart
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
