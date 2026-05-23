// Job openings data - Easy to update after deployment
export interface JobOpening {
  id: number
  title: string
  department: string
  location: string
  type: string
  experience: string
  skills: string[]
  description: string
  requirements: string[]
  isActive?: boolean // Optional field to show/hide positions
}

export const jobOpenings: JobOpening[] = [
  {
    id: 1,
    title: 'FullStack Developer with AI',
    department: 'Engineering',
    location: 'Remote',
    type: 'Internship',
    experience: 'Basic to Intermediate',
    skills: ['React', 'Node.js', 'Python', 'AI/ML', 'JavaScript', 'APIs'],
    description: 'Work on real-time projects involving full-stack development with AI integration. Candidates will be selected based on their completed real-time projects demonstrating both frontend and backend skills with AI components.',
    requirements: [
      'Strong portfolio of real-time projects with AI integration',
      'Proficiency in React and Node.js',
      'Basic understanding of AI/ML concepts',
      'Experience with API development and integration',
      'Demonstrated ability to complete end-to-end projects'
    ],
    isActive: true
  },
  {
    id: 2,
    title: 'Data Science with FullStack',
    department: 'Engineering',
    location: 'Remote',
    type: 'Internship',
    experience: 'Basic to Intermediate',
    skills: ['Python', 'Data Analysis', 'React', 'Node.js', 'Machine Learning', 'SQL'],
    description: 'Combine data science expertise with full-stack development skills to build data-driven applications. Selection based on real-time projects showcasing both data science and web development capabilities.',
    requirements: [
      'Portfolio of real-time projects combining data science and web development',
      'Proficiency in Python for data analysis and machine learning',
      'Experience with React and Node.js',
      'Knowledge of databases and data visualization',
      'Demonstrated ability to build end-to-end data-driven applications'
    ],
    isActive: true
  },
  {
    id: 3,
    title: 'Mobile App Developer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Internship',
    experience: 'Basic to Intermediate',
    skills: ['React Native', 'Flutter', 'iOS', 'Android', 'JavaScript', 'Dart'],
    description: 'Develop mobile applications for iOS and Android platforms. Candidates will be selected based on real-time mobile app projects they have completed and published.',
    requirements: [
      'Portfolio of real-time mobile app projects',
      'Proficiency in React Native or Flutter',
      'Experience with mobile app development lifecycle',
      'Published apps on App Store or Play Store preferred',
      'Strong understanding of mobile UI/UX principles'
    ],
    isActive: true
  },
  {
    id: 4,
    title: 'Software Developer (General)',
    department: 'Engineering',
    location: 'Remote',
    type: 'Internship',
    experience: 'Basic to Intermediate',
    skills: ['JavaScript', 'Python', 'Git', 'Problem Solving', 'APIs'],
    description: 'General software development role for candidates with strong programming fundamentals. Selection based on completed real-time projects demonstrating coding skills and problem-solving abilities.',
    requirements: [
      'Strong portfolio of real-time programming projects',
      'Proficiency in at least one programming language',
      'Experience with Git version control',
      'Demonstrated problem-solving skills',
      'Ability to work independently on projects'
    ],
    isActive: true
  }
]

// Helper function to get only active job openings
export const getActiveJobOpenings = (): JobOpening[] => {
  return jobOpenings.filter(job => job.isActive !== false)
}

// Helper function to get job by ID
export const getJobById = (id: number): JobOpening | undefined => {
  return jobOpenings.find(job => job.id === id)
}

// Instructions for updating job openings:
/*
  TO UPDATE JOB OPENINGS AFTER DEPLOYMENT:

  1. ADDING A NEW POSITION:
     - Add a new object to the jobOpenings array
     - Assign a unique ID
     - Set isActive: true
     - Fill in all required fields

  2. REMOVING A POSITION:
     - Set isActive: false (recommended)
     - OR remove the object entirely

  3. UPDATING A POSITION:
     - Find the job by ID
     - Update any field (title, skills, requirements, etc.)
     - Save and redeploy

  4. DEPLOYMENT:
     - Push changes to your Git repository
     - Your hosting platform will automatically redeploy
     - Changes will be live within minutes

  EXAMPLE - Adding a new position:
  {
    id: 5,
    title: 'DevOps Engineer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Internship',
    experience: 'Intermediate',
    skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Linux'],
    description: 'Manage deployment pipelines and cloud infrastructure...',
    requirements: [
      'Experience with containerization (Docker)',
      'Knowledge of cloud platforms (AWS/GCP)',
      'Understanding of CI/CD pipelines'
    ],
    isActive: true
  }
*/
