
import './App.css'

function App() {
  return (
    <div className="website">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2>IT-SKILLS<span>.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#team">Team</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HOME PAGE */}
      <section className="hero" id="home">

        <p className="tagline">
          WELCOME TO IT-SKILLS
        </p>

        <h1>
          WE CREATE<br />
          <span>THE FUTURE.</span>
        </h1>

        <p className="hero-text">
          Seven minds. One vision. Endless possibilities.
          We learn, build and grow together through technology.
        </p>

        <div className="hero-buttons">
          <a href="#about" className="btn">
            Explore More ↗
          </a>

          <a href="#team" className="outline-btn">
            Meet Our Team
          </a>
        </div>

        <div className="hero-bottom">
          <span>CREATIVE MINDS</span>
          <span>•</span>
          <span>SMART IDEAS</span>
          <span>•</span>
          <span>FUTURE READY</span>
        </div>

      </section>

      {/* FOOTER */}
      <footer>
        © 2026 IT-SKILLS. ALL RIGHTS RESERVED.
      </footer>

    </div>
  )
}

export default App
