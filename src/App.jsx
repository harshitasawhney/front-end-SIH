import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Auth
import Login from './pages/auth/login'
import Register from './pages/auth/register'

// Student
import StudentDashboard from './pages/student/studentDashboard'
import Opportunities from './pages/student/opportunities'
import Applications from './pages/student/applications'
import SkillAssessment from './pages/student/skillAssessment'

// Recruiter
import RecruiterDashboard from './pages/recruiter/recruiterDashboard'
import PostOpportunity from './pages/recruiter/postOpportunity'
import CandidatePipeline from './pages/recruiter/candidatePipeline'

// Institution
import InstitutionDashboard from './pages/institution/institutionDashboard'
import StudentDirectory from './pages/institution/studentDirectory'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/opportunities" element={<Opportunities />} />
        <Route path="/student/applications" element={<Applications />} />
        <Route path="/student/skill-assessment" element={<SkillAssessment />} />

        <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
        <Route path="/recruiter/post-opportunity" element={<PostOpportunity />} />
        <Route path="/recruiter/candidates" element={<CandidatePipeline />} />

        <Route path="/institution/dashboard" element={<InstitutionDashboard />} />
        <Route path="/institution/students" element={<StudentDirectory />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
