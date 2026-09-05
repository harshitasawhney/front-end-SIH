import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Login from './pages/Login'
import SkillAssessment from './pages/SkillAssessment'
import Profile from './pages/Profile'
import Browse from './pages/Browse'
import Applications from './pages/Applications'
import Portfolio from './pages/Portfolio'

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Login</Link> | <Link to="/assessment">Assessment</Link> | <Link to="/profile">Profile</Link> | <Link to="/browse">Browse</Link> | <Link to="/applications">Applications</Link> | <Link to="/portfolio">Portfolio</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/assessment" element={<SkillAssessment />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/portfolio" element={<Portfolio />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App