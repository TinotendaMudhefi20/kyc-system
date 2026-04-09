import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';

function UploadPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [error, setError] = useState('');

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a file');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('documentType', 'ID_CARD');

    try {
      await API.post(`/applicants/${id}/documents`, formData);

      alert('Document uploaded successfully');

      navigate(`/status/${id}`);
    } catch (err) {
      setError('Upload failed. Please try again.');
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4 text-center">
        <h2 className="mb-3">Upload Document</h2>
        <p className="text-muted">
          Please upload your ID or passport for verification
        </p>

        <div className="mb-3">
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            className="form-control form-control-sm"
            onChange={(e) => {
              setFile(e.target.files[0]);
              setError('');
            }}

           
          />
          <small className="text-danger">{error}</small>
        </div>

        <button
          className="btn btn-primary w-100"
          onClick={handleUpload}
        >
          Upload Document
        </button>
      </div>
    </div>
  );
}

export default UploadPage;