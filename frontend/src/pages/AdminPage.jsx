import { useEffect, useState } from 'react';
import API from '../services/api';


function AdminPage() {
  const [applicants, setApplicants] = useState([]);

  const fetchApplicants = async () => {
    try {
      const res = await API.get('/admin/applicants');
      setApplicants(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const review = async (id, status) => {
    try {
      await API.patch(`/admin/applicants/${id}/review`, {
        documentStatus: status,
        reviewNotes: 'Reviewed via UI',
      });

      fetchApplicants(); // refresh list
    } catch (err) {
      alert('Error reviewing applicant');
    }
  };

  useEffect(() => {
    fetchApplicants();
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Admin Dashboard</h2>

      {applicants.map((a) => (
        <div key={a.id} className="card p-3 mb-3 shadow">
          <h5>{a.fullName}</h5>
          <p>Email: {a.email}</p>
          <p>Status: {a.status}</p>

          <button
            className="btn btn-success me-2"
            onClick={() => review(a.id, 'APPROVED')}
          >
            Approve
          </button>

          <button
            className="btn btn-danger"
            onClick={() => review(a.id, 'REJECTED')}
          >
            Reject
          </button>
        </div>
      ))}
    </div>
  );
}

export default AdminPage;