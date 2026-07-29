export default function Home() {
  return (
    <section id="home" className="section home-section">
      <div className="container home-container">
        <div className="home-text">
          <div className="home-badge">✦ Designing Impactful User Experiences</div>
          <h1>Hello, I'm <span>Syed Ibrahim S</span></h1>
          <h2>UI/UX Designer &amp; Data Analyst</h2>
          <p>Crafting beautiful, intuitive digital experiences through thoughtful design and clean code.</p>
          <div className="home-buttons">
            <a href="#projects" className="btn primary-btn cursor-target">View Projects →</a>
            <a href="#contact" className="btn outline-btn cursor-target">Contact Me</a>
          </div>
        </div>
        <div className="home-image">
          <div className="photo-wrapper">
            <div className="photo-circle">
              <img src="/templates/your-image.jpeg" alt="Syed Ibrahim S" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
