
import React, { useContext, useState } from 'react';
import { SiThunderstore } from 'react-icons/si';
import { HiMiniShoppingCart } from 'react-icons/hi2';
import { IoSearch } from 'react-icons/io5';
import { Link, useNavigate } from 'react-router-dom';
import DataContext from '../context/DataContext';
// import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

const Navbar = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const { cart } = useContext(DataContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(`/product/search/${searchTerm}`);
    setSearchTerm("");
  };

  return (
    <div className="navbar navbar-expand-lg navbar-dark bg-dark px-2 py-2 sticky-top shadow">
      <div className="container-fluid">
        {/* Brand */}
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <SiThunderstore className="text-primary fs-2 me-2" />
          <span className="fs-4 fw-bold">Stylic</span>
        </Link>

        {/* Toggler */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible Content */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          {/* Search Form */}
          <form className="d-flex mx-auto my-2" onSubmit={handleSubmit}>
            <input
              type="search"
              className="form-control me-2"
              placeholder="Search Products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="btn btn-danger">
              <IoSearch />
            </button>
          </form>

          {/* Navigation Links */}
          <ul className="navbar-nav mx-auto d-flex gap-3">
            <li>
              <Link to="/" className="nav-link category-link">
                Home
              </Link>
            </li>
            {['T-Shirts'].map((cat) => (
              <li key={cat} className="nav-items">
                <Link
                  to={`/product/category/${cat}`}
                  className="nav-link category-link"
                >
                  {cat}
                </Link>
              </li>
            ))}
          </ul>

          {/* Cart Button */}
          <Link
            type="button"
            className="btn btn-primary position-relative cart-btn"
            to="/cart"
          >
            <HiMiniShoppingCart className="fs-4" />
            {cart.length > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {cart.length}
                <span className="visually-hidden">items in cart</span>
              </span>
            )}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;