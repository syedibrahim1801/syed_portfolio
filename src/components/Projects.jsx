import BorderGlow from './BorderGlow'

const projects = [
  {
    title: 'My Budget',
    subtitle: 'Personal Finance Management App - UI/UX Design',
    desc: 'A comprehensive budget tracking application design focused on intuitive expense management, financial insights, and user-friendly budget planning features.',
    features: ['Clean and modern interface design', 'Intuitive expense categorization', 'Interactive data visualizations', 'Mobile-first responsive design'],
    link: 'https://www.figma.com/design/86PidjNqJa1zCLKO8ue4Lk/my-budget?node-id=0-1&p=f',
    linkText: 'View Demo →',
  },
  {
    title: 'Clinic Management System',
    subtitle: 'Healthcare Management Platform - UI/UX Design',
    desc: 'A comprehensive clinic management system design focusing on patient care, appointment scheduling, and healthcare provider workflow optimization.',
    features: ['Patient dashboard and records', 'Appointment scheduling system', 'Doctor and staff interfaces', 'Medical data visualization'],
    link: 'https://www.figma.com/design/7OySgSnwHrTjHB5CKjq4AQ/clinic-07?node-id=0-1&p=f',
    linkText: 'View Demo →',
  },
  {
    title: 'Civic AI',
    subtitle: 'AI-Powered Civic Engagement Platform - Web Development',
    desc: 'A smart civic assistant that leverages AI to help citizens access government services, report issues, and stay informed about local governance.',
    features: ['AI-driven citizen support chatbot', 'Issue reporting and tracking system', 'Government service directory', 'Real-time civic updates and alerts'],
    link: 'https://github.com/syedibrahim1801/civic-ai.git',
    linkText: 'View on GitHub →',
  },
  {
    title: 'Apti-fresher',
    subtitle: 'Aptitude Practice Game - Web Development',
    desc: 'An interactive aptitude training game designed for freshers to sharpen their logical reasoning, quantitative, and verbal skills through engaging challenges.',
    features: ['Aptitude quiz with multiple categories', 'Score tracking and performance insights', 'Timed challenges for exam readiness', 'Beginner-friendly UI'],
    link: 'https://github.com/syedibrahim1801/apti-game.git',
    linkText: 'View on GitHub →',
  },
  {
    title: 'Air Writing System',
    subtitle: 'Gesture-Based Writing Interface - Web Development',
    desc: 'A computer vision powered air writing system that lets users write in the air using hand gestures, recognized and rendered in real time on screen.',
    features: ['Real-time hand gesture recognition', 'Air-to-screen text rendering', 'Touchless interaction interface', 'Computer vision integration'],
    link: 'https://github.com/syedibrahim1801/v0-air-writing-system.git',
    linkText: 'View on GitHub →',
  },
  {
    title: 'UI/UX Course Platform',
    subtitle: 'Educational Platform - UI/UX Design',
    desc: 'A comprehensive online course platform design focused on delivering engaging UI/UX education with interactive lessons and practical exercises.',
    features: ['Interactive learning modules', 'Progress tracking system', 'Course content organization', 'Student dashboard interface'],
    link: 'https://www.figma.com/design/v2OLVvuqxJA1gKqPbYI8vX/course?node-id=0-1&p=f',
    linkText: 'View Demo →',
  },
]

const glowProps = {
  edgeSensitivity: 80,
  glowRadius: 40,
  glowIntensity: 1,
  coneSpread: 25,
  colors: ['#c084fc', '#f472b6', '#38bdf8'],
  backgroundColor: '#030712',
  borderRadius: 16,
}

export default function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map(p => (
            <BorderGlow key={p.title} {...glowProps} className="project-card cursor-target">
              <h2>{p.title}</h2>
              <p>{p.subtitle}</p>
              <p>{p.desc}</p>
              <h4>Key Features:</h4>
              {p.features.map(f => <p key={f}>• {f}</p>)}
              <a href={p.link} target="_blank" rel="noreferrer">{p.linkText}</a>
            </BorderGlow>
          ))}
        </div>
      </div>
    </section>
  )
}
