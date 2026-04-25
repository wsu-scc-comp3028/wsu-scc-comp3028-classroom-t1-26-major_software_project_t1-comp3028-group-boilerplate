export const students = [
  {
    id: 1,
    studentNumber: '2234567',
    firstName: 'Javid',
    lastName: 'Rezaee',
    email: 'javid@example.com',
    course: 'Bachelor of ICT'
  }
];

export const activities = [
  {
    id: 1,
    studentId: 1,
    title: 'Resume Workshop',
    type: 'Workshop',
    completedAt: '2026-04-01',
    points: 10
  },
  {
    id: 2,
    studentId: 1,
    title: 'LinkedIn Profile Review',
    type: 'Advisor Session',
    completedAt: '2026-04-05',
    points: 15
  },
  {
    id: 3,
    studentId: 1,
    title: 'Mock Interview',
    type: 'Interview Practice',
    completedAt: '2026-04-10',
    points: 20
  }
];

export const skills = [
  { id: 1, studentId: 1, name: 'Communication', level: 3 },
  { id: 2, studentId: 1, name: 'Teamwork', level: 4 },
  { id: 3, studentId: 1, name: 'Interview Skills', level: 2 }
];

export const readinessSnapshots = [
  {
    id: 1,
    studentId: 1,
    score: 68,
    band: 'Medium',
    createdAt: '2026-04-10'
  }
];

export const alerts = [
  {
    id: 1,
    studentId: 1,
    riskLevel: 'Medium',
    reason: 'Low recent engagement and incomplete readiness milestones',
    status: 'Open',
    createdAt: '2026-04-11'
  }
];