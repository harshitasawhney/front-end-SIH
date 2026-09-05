// Shared mock data for SkillBridge SIH Prototype

export const mockCurrentUser = {
  id: "std_101",
  name: "Ishan Sharma",
  email: "ishan@college.edu",
  role: "student",
  college: "National Institute of Technology",
  department: "Computer Science & Engineering",
  cgpa: 8.7,
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  verifiedSkills: [
    { name: "React.js", score: 85, category: "Frontend" },
    { name: "Node.js", score: 70, category: "Backend" },
    { name: "Python", score: 60, category: "Programming" },
    { name: "SQL", score: 78, category: "Database" },
  ]
};

export const mockBenchmarkRoles = [
  {
    roleName: "Full Stack Web Developer",
    targetSkills: [
      { name: "React.js", benchmark: 80 },
      { name: "Node.js", benchmark: 75 },
      { name: "SQL", benchmark: 70 },
      { name: "Docker", benchmark: 60 },
      { name: "System Design", benchmark: 65 }
    ]
  },
  {
    roleName: "AI / Data Science Engineer",
    targetSkills: [
      { name: "Python", benchmark: 85 },
      { name: "Machine Learning", benchmark: 75 },
      { name: "SQL", benchmark: 80 },
      { name: "Data Visualization", benchmark: 70 }
    ]
  }
];

export const mockOpportunities = [
  {
    id: "opp_1",
    title: "Junior Frontend Developer Intern",
    company: "Nexus Technologies",
    type: "Internship",
    location: "Bangalore (Hybrid)",
    stipend: "₹25,000 / month",
    deadline: "2026-04-15",
    postedBy: "Tech Recruiter",
    requiredSkills: ["React.js", "Tailwind CSS", "JavaScript"],
    minCgpa: 7.5,
    matchScore: 92,
    whyMatched: ["Matches your React score (85/100)", "CGPA meets threshold (8.7 vs 7.5)"]
  },
  {
    id: "opp_2",
    title: "Full Stack Engineer (Graduate Role)",
    company: "CloudCore Systems",
    type: "Job",
    location: "Pune (On-site)",
    stipend: "₹8.5 LPA",
    deadline: "2026-04-30",
    postedBy: "HR Talent Lead",
    requiredSkills: ["React.js", "Node.js", "SQL", "Docker"],
    minCgpa: 8.0,
    matchScore: 78,
    whyMatched: ["React & SQL verified", "Gap detected: Docker required"]
  },
  {
    id: "opp_3",
    title: "AI in Healthcare Research Assistant",
    company: "NIT AI Lab & IIT Bombay",
    type: "Research",
    location: "Remote / Campus",
    stipend: "₹15,000 grant",
    deadline: "2026-05-10",
    postedBy: "Dr. A. Verma (Professor)",
    requiredSkills: ["Python", "Machine Learning", "Data Analysis"],
    minCgpa: 8.5,
    matchScore: 65,
    whyMatched: ["Eligible CGPA", "Python score verified (60/100)"]
  }
];

export const mockApplications = [
  {
    id: "app_01",
    opportunityId: "opp_1",
    title: "Junior Frontend Developer Intern",
    company: "Nexus Technologies",
    type: "Internship",
    appliedDate: "2026-03-28",
    status: "Shortlisted",
    stageIndex: 2
  },
  {
    id: "app_02",
    opportunityId: "opp_2",
    title: "Full Stack Engineer (Graduate Role)",
    company: "CloudCore Systems",
    type: "Job",
    appliedDate: "2026-03-25",
    status: "Under Review",
    stageIndex: 1
  }
];

export const mockQuizQuestions = [
  {
    id: 1,
    skill: "React.js",
    question: "What hook is used to perform side effects in functional React components?",
    options: ["useState", "useEffect", "useContext", "useReducer"],
    correctAnswer: 1
  },
  {
    id: 2,
    skill: "React.js",
    question: "How do you pass data from a parent to a child component in React?",
    options: ["Using State", "Using Props", "Using Redux only", "Using LocalStorage"],
    correctAnswer: 1
  },
  {
    id: 3,
    skill: "Node.js",
    question: "Which core module in Node.js handles file operations asynchronously?",
    options: ["http", "path", "fs", "events"],
    correctAnswer: 2
  }
];