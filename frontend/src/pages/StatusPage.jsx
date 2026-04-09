import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../services/api';

function StatusPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await API.get(`/applicants/${id}/status`);
        setData(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchStatus();
  }, [id]);

  if (!data) return <p className="text-center mt-5">Loading...</p>;

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2 className="text-center mb-4">Application Status</h2>

        <p><strong>Name:</strong> {data.fullName}</p>
        <p><strong>Email:</strong> {data.email}</p>
        <p><strong>OTP Verified:</strong> {data.otpVerified ? 'Yes' : 'No'}</p>
        <p><strong>Document Status:</strong> {data.documentStatus}</p>
        <p><strong>Final Status:</strong> {data.finalStatus}</p>
      </div>
    </div>
  );
}

export default StatusPage;