import React from "react";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        {/* Logo / Brand */}
        <a className="navbar-brand fw-bold" href="#">
          Jersey Haven
        </a>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Content */}
        <div className="collapse navbar-collapse" id="navbarContent">

          {/* Links */}
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active" href="#">Premier League</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">Across Europe</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">Others</a>
            </li>
          </ul>

          {/* Search Bar */}
          <form className="d-flex ms-lg-3 my-2 my-lg-0">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search products..."
            />
            <button className="btn btn-outline-light" type="submit">
              Search
            </button>
          </form>

          {/* Cart Button */}
          <button className="btn btn-warning ms-lg-3 mt-2 mt-lg-0">
            Cart 🛒
          </button>

        </div>
      </div>
    </nav>
  );
}
export default Navbar;