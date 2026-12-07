import { Routes, Route } from "react-router-dom";

import Registration from "./components/registration";
import Login from "./components/login"; 
import TermsAndConditions from "./components/TermsAndConditions";
import PrivacyPolicy from "./components/PrivacyPolicy";
import ForgotPassword from "./components/ForgotPassword";
import AdminDashboard from "./components/AdminDashboard";
import DoctorDashboard from "./components/DoctorDashboard"; 
import PatientDashboard from "./components/PatientDashboard";
function App() {
  return (
    
      <Routes>
        <Route path="/" element={<Registration />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/login" element={<Login />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions/>}/>
        <Route path="/privacy-policy" element={<PrivacyPolicy/>}/>
        <Route path="/forgot-password" element={<ForgotPassword/>}/>
        <Route path="/admin-dashboard" element={<AdminDashboard/>}/>
        <Route path="/doctor-dashboard" element={<DoctorDashboard/>}/>
        <Route path="/patient-dashboard" element={<PatientDashboard/>}/>
      </Routes>
    
  );
}
export default App;

