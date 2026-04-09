import { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

function ApplicantFormPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    nationalId: '',
    loanAmount: '',
    loanPurpose: '',
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!form.fullName.trim()) newErrors.fullName = 'Full name is required';

    if (!form.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!form.phone.trim()) newErrors.phone = 'Phone is required';
    if (!form.nationalId.trim()) newErrors.nationalId = 'National ID is required';

    if (!form.loanAmount) {
      newErrors.loanAmount = 'Loan amount is required';
    } else if (Number(form.loanAmount) <= 0) {
      newErrors.loanAmount = 'Must be greater than 0';
    }

    if (!form.loanPurpose.trim()) newErrors.loanPurpose = 'Loan purpose is required';

    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const res = await API.post('/applicants', form);
      alert(`OTP (demo): ${res.data.demoOtp}`);
      navigate(`/otp/${res.data.applicantId}`);
    } catch (err) {
      alert('Error submitting form');
    }
  };

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card shadow p-4" style={{ width: '400px' }}>
        <h4 className="text-center mb-3">Loan Application</h4>

        <form onSubmit={handleSubmit}>

          <div className="mb-2">
            <label className="form-label small">Full Name</label>
            <input name="fullName" className="form-control form-control-sm" onChange={handleChange} />
            <small className="text-danger">{errors.fullName}</small>
          </div>

          <div className="mb-2">
            <label className="form-label small">Email</label>
            <input name="email" className="form-control form-control-sm" onChange={handleChange} />
            <small className="text-danger">{errors.email}</small>
          </div>

          <div className="mb-2">
            <label className="form-label small">Phone</label>
            <input name="phone" className="form-control form-control-sm" onChange={handleChange} />
            <small className="text-danger">{errors.phone}</small>
          </div>

          <div className="mb-2">
            <label className="form-label small">National ID</label>
            <input name="nationalId" className="form-control form-control-sm" onChange={handleChange} />
            <small className="text-danger">{errors.nationalId}</small>
          </div>

          <div className="mb-2">
            <label className="form-label small">Loan Amount</label>
            <input type="number" name="loanAmount" className="form-control form-control-sm" onChange={handleChange} />
            <small className="text-danger">{errors.loanAmount}</small>
          </div>

          <div className="mb-2">
            <label className="form-label small">Loan Purpose</label>
            <input name="loanPurpose" className="form-control form-control-sm" onChange={handleChange} />
            <small className="text-danger">{errors.loanPurpose}</small>
          </div>

          <button className="btn btn-primary btn-sm w-100 mt-3">
            Submit Application
          </button>

        </form>
      </div>
    </div>
  );
}

export default ApplicantFormPage;