import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">KYC System</Link>

        <div>
          <Link className="btn btn-outline-light me-2" to="/">
            Home
          </Link>

          <Link className="btn btn-outline-light me-2" to="/apply">
            Apply
          </Link>

          <Link className="btn btn-outline-light me-2" to="/terms">
            Terms
          </Link>

          <Link className="btn btn-outline-light me-2" to="/contact">
            Contact
          </Link>

          <Link className="btn btn-warning" to="/admin">
            Admin
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;