import BorderGlow from './BorderGlow'

const infoCards = [
  {
    title: 'Education',
    items: ['B.E Electronics and Communication Engineering – Mailam Engineering College (2023–2027)', 'HSC – E.S Matric Higher Secondary School (2022–2023)'],
  },
  {
    title: 'Certifications & Achievements',
    items: ['AICTE - UI/UX Design', 'Corizo - UI/UX Design', 'QbatzClay - HTML, CSS, JavaScript', 'Microsoft - Excel & Power BI', 'College Paper Presentation'],
  },
  {
    title: 'Sports Achievements',
    items: ['100m Sprint Athlete - Individual Games', 'Kho Kho Player - Team Games'],
  },
  {
    title: 'Technical Skills',
    items: ['HTML, CSS, JavaScript', 'UI/UX Design', 'Data Analysis (Excel, Power BI, SQL, Python basics)'],
  },
  {
    title: 'Current Focus',
    items: ['Building real-world frontend projects', 'Minor Project Completed', 'Preparing for internships'],
  },
]

const glowProps = {
  edgeSensitivity: 70,
  glowRadius: 40,
  glowIntensity: 1,
  coneSpread: 25,
  colors: ['#c084fc', '#f472b6', '#38bdf8'],
  backgroundColor: '#030712',
  borderRadius: 16,
}

export default function About() {
  return (
    <>
      <section id="about" className="section">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <p className="section-text">
            Passionate about creating meaningful digital experiences through design and technology.
            I'm currently pursuing my B.E. in Electronics and Communication Engineering at Mailam Engineering College (2023–2027).
            My passion lies in UI/UX design and front-end development, where I combine creativity with technical skills to build intuitive and visually appealing digital solutions.
          </p>
        </div>
      </section>

      <section id="extra-info" className="section">
        <div className="container">
          <h2 className="section-title">More About Me</h2>
          <div className="info-grid">
            {infoCards.map(card => (
              <BorderGlow key={card.title} {...glowProps} className="info-card cursor-target">
                <h3>{card.title}</h3>
                <ul>
                  {card.items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </BorderGlow>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
