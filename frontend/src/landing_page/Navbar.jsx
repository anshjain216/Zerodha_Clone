import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg border-bottom sticky-top"
      style={{ backgroundColor: "white" }}
    >
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          <img
            src="logo.svg"
            alt="logo"
            style={{ width: "25%", marginLeft: "6rem" }}
          />
        </Link>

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

        <div
          className="collapse navbar-collapse"
          id="navbarSupportedContent"
          style={{ marginLeft: "18rem" }}
        >
          <ul className="navbar-nav mb-2 mb-lg-0">
            <li className="nav-item ps-0">
              <Link
                className="nav-link active"
                aria-current="page"
                to="/signup"
              >
                Signup
              </Link>
            </li>

            <li className="nav-item ps-4">
              <Link className="nav-link active" to="/about">
                About
              </Link>
            </li>

            <li className="nav-item ps-4">
              <Link className="nav-link active" to="/products">
                Products
              </Link>
            </li>

            <li className="nav-item ps-4">
              <Link className="nav-link active" to="/pricing">
                Pricing
              </Link>
            </li>

            <li className="nav-item ps-4">
              <Link className="nav-link active" to="/support">
                Support
              </Link>
            </li>

            <li className="nav-item ps-4">
              <a className="nav-link active" href="#">
                <i className="fa-solid fa-bars"></i>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;