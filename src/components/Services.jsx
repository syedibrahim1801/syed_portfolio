import BorderGlow from './BorderGlow'

const services = [
  {
    title: 'UI/UX Design',
    desc: 'Creating intuitive and visually appealing user interfaces with focus on user experience.',
    items: ['User Research & Analysis', 'Wireframing & Prototyping', 'Visual Design Systems', 'Usability Testing', 'Responsive Design'],
  },
  {
    title: 'Web Design',
    desc: 'Building modern, responsive websites with clean code and beautiful aesthetics.',
    items: ['Front-end Development', 'Responsive Web Design', 'Performance Optimization', 'Cross-browser Compatibility', 'Modern Frameworks'],
  },
  {
    title: 'Graphic Design',
    desc: 'Creating compelling visual content using Canva and design principles.',
    items: ['Brand Identity Design', 'Marketing Materials', 'Social Media Graphics', 'Print Design', 'Digital Illustrations'],
  },
]

const whyItems = [
  { title: 'Fast Delivery', desc: 'Layouts that look professional on both desktop and mobile screens.' },
  { title: 'Attention to Detail', desc: 'Meticulous approach to every design element.' },
  { title: 'Collaborative', desc: 'Working closely with you throughout the process.' },
]

const glowProps = {
  edgeSensitivity: 70,
  glowRadius: 40,
  glowIntensity: 1,
  coneSpread: 25,
  colors: ['#38bdf8', '#c084fc', '#f472b6'],
  backgroundColor: '#030712',
  borderRadius: 16,
}

export default function Services() {
  return (
    <>
      <section id="services" className="section">
        <div className="container">
          <h2 className="section-title">Services</h2>
          <div className="services-grid">
            {services.map(s => (
              <BorderGlow key={s.title} {...glowProps} className="service-card cursor-target">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                {s.items.map(i => <p key={i}>• {i}</p>)}
              </BorderGlow>
            ))}
          </div>
        </div>
      </section>

      <section id="why-me" className="section">
        <div className="container">
          <h2 className="section-title">Why Choose My Services?</h2>
          <div className="why-grid">
            {whyItems.map(w => (
              <BorderGlow key={w.title} {...glowProps} className="why-item cursor-target">
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </BorderGlow>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
