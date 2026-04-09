import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ApplicantFormPage from './pages/ApplicantFormPage';
import OtpPage from './pages/OtpPage';
import UploadPage from './pages/UploadPage';
import StatusPage from './pages/StatusPage';
import AdminPage from './pages/AdminPage';
import TermsPage from './pages/TermsPage';
import ContactPage from './pages/ContactPage';
import AdminLoginPage from './pages/AdminLoginPage';

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/apply" element={<ApplicantFormPage />} />
        <Route path="/otp/:id" element={<OtpPage />} />
        <Route path="/upload/:id" element={<UploadPage />} />
        <Route path="/status/:id" element={<StatusPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        
      </Routes>
    </Router>
  );
}

export default App;