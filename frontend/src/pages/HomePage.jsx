import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="container mt-5 text-center">
      <h1 className="mb-4">Welcome to KYC Loan System</h1>

      <p className="mb-4">
        Apply for a loan quickly and securely with our verification system.
      </p>

      <Link to="/apply" className="btn btn-primary me-3">
        Apply for Loan
      </Link>

      <Link to="/terms" className="btn btn-secondary me-3">
        Terms & Conditions
      </Link>

      <Link to="/contact" className="btn btn-info">
        Contact Us
      </Link>
    </div>
  );
}

export default HomePage;