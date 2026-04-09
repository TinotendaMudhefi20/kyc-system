import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';

function OtpPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    try {
      await API.post(`/applicants/${id}/verify-otp`, { otp });
      navigate(`/upload/${id}`);
    } catch (err) {
      setError('Invalid or expired OTP');
    }
  };

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card shadow p-4 text-center" style={{ width: '350px' }}>
        <h4 className="mb-2">OTP Verification</h4>
        <p className="text-muted small">Enter the 6-digit code</p>

        <div className="mb-2">
          <input
            type="text"
            maxLength="6"
            className="form-control form-control-sm text-center"
            value={otp}
            onChange={(e) => {
              setOtp(e.target.value);
              setError('');
            }}
          />
          <small className="text-danger">{error}</small>
        </div>

        <button className="btn btn-success btn-sm w-100 mt-2" onClick={handleSubmit}>
          Verify OTP
        </button>
      </div>
    </div>
  );
}

export default OtpPage;