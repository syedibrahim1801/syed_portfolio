import BorderGlow from './BorderGlow'

const skills = [
  { category: 'Programming', tags: ['Python'] },
  { category: 'Frontend', tags: ['HTML', 'CSS', 'JavaScript'] },
  { category: 'Backend', tags: ['Flask'] },
  { category: 'Design', tags: ['UI', 'UX'] },
  { category: 'AI / ML', tags: ['Numpy', 'Pandas', 'YOLO', 'OpenCV'] },
  { category: 'Tools', tags: ['Figma', 'Git', 'GitHub', 'VS Code', 'Power BI', 'Excel'] },
  { category: 'Database', tags: ['MySQL'] },
  { category: 'Soft Skills', tags: ['Decision Making', 'Problem-Solving', 'Team Work'] },
]

const glowProps = {
  edgeSensitivity: 60,
  glowRadius: 35,
  glowIntensity: 1,
  coneSpread: 25,
  colors: ['#38bdf8', '#c084fc', '#f472b6'],
  backgroundColor: '#030712',
  borderRadius: 14,
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {skills.map(s => (
            <BorderGlow key={s.category} {...glowProps} className="skill-category cursor-target">
              <h3>{s.category}</h3>
              <div className="skill-tags">
                {s.tags.map(tag => <span key={tag}>{tag}</span>)}
              </div>
            </BorderGlow>
          ))}
        </div>
      </div>
    </section>
  )
}
