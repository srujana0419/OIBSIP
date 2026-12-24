
import { useState } from "react";
import "./App.css";

const projects = [
  {
    number: "01",
    category: "PRICE TRACKING · WEB APPLICATION",
    title: "PricePulse",
    description:
      "A smart e-commerce price tracker that monitors product prices, stores price history and helps users follow their target prices.",
    technologies: ["Python", "SQL", "Web Scraping"],
  },
  {
    number: "02",
    category: "E-COMMERCE · FRONTEND",
    title: "Grocery Web Application",
    description:
      "A responsive grocery shopping experience with product listings, shopping cart functionality and a clean user interface.",
    technologies: ["HTML", "CSS", "JavaScript"],
  },
  {
    number: "03",
    category: "ARTIFICIAL INTELLIGENCE",
    title: "AI Chatbot",
    description:
      "A Python-based chatbot that uses basic natural language processing and intent recognition to respond to user messages.",
    technologies: ["Python", "NLP", "Intent Recognition"],
  },
  {
    number: "04",
    category: "PRODUCTIVITY · APPLICATION",
    title: "Project Management App",
    description:
      "A project management application for organizing tasks, tracking deadlines and maintaining project information.",
    technologies: ["Python", "Database", "Web Development"],
  },
  {
    number: "05",
    category: "WEB DESIGN · OASIS INFOBYTE",
    title: "FOSSIL — Watch Landing Page",
    description:
      "An elegant watch-inspired landing page featuring product sections, stylish visuals and a responsive layout.",
    technologies: ["HTML5", "CSS3", "Flexbox", "CSS Grid"],
  },
  {
    number: "06",
    category: "AI-ASSISTED DEVELOPMENT",
    title: "Creative Mobile App",
    description:
      "A modern mobile-focused application developed with Lovable, featuring a clean interface and creative layouts.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Lovable"],
  },
];

const skillGroups = [
  {
    number: "01",
    title: "Programming",
    skills: ["Python", "Java (Basic)", "SQL"],
  },
  {
    number: "02",
    title: "Web Development",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Flask"],
  },
  {
    number: "03",
    title: "Data & Analytics",
    skills: ["Pandas", "NumPy", "MySQL", "Data Analysis"],
  },
  {
    number: "04",
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "VS Code", "AWS EC2", "AWS S3"],
  },
];

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={`site ${darkMode ? "dark-theme" : "light-theme"}`}>
      {/* NAVIGATION */}
      <header className="site-header">
        <a href="#home" className="wordmark" onClick={closeMenu}>
          S<span>.</span>E
        </a>

        <button
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "CLOSE −" : "MENU +"}
        </button>

        <nav className={`navigation ${menuOpen ? "navigation-open" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Expertise</a>
          <a href="#projects" onClick={closeMenu}>Selected Work</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <div className="header-actions">
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark and light theme"
            title="Toggle theme"
          >
            {darkMode ? "☀ Light" : "☾ Dark"}
          </button>
          <a href="/resume.pdf" className="header-resume" download>
            Resume ↗
          </a>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero-editorial section-wrap" id="home">
          <div className="hero-topline reveal">
            <span>PORTFOLIO · 2026</span>
            <span>HYDERABAD, INDIA</span>
          </div>

          <div className="hero-main">
            <div className="hero-copy">
              <p className="eyebrow reveal">HELLO, I'M SRUJANA</p>

              <h1 className="hero-title reveal">
                Curiosity
                <br />
                meets <em>creation.</em>
              </h1>

              <p className="hero-intro reveal">
                I'm Srujana Elchalwar — an Information Technology
                undergraduate exploring the intersection of technology,
                thoughtful design and data.
              </p>

              <div className="hero-links reveal">
                <a href="#projects" className="text-link">
                  EXPLORE MY WORK <span>↗</span>
                </a>
                <a href="#contact" className="text-link secondary-link">
                  GET IN TOUCH <span>↗</span>
                </a>
              </div>

              <p className="hero-aside reveal">
                "Making mistakes, fixing bugs, calling it experience."
              </p>
            </div>

            <div className="hero-visual reveal">
              <div className="portrait-frame">
                <img
                  src="/images/srujanaimg.jpg"
                  alt="Portrait of Srujana Elchalwar"
                  className="portrait"
                />
              </div>
              <div className="portrait-caption">
                <span>THE PERSON BEHIND THE PIXELS</span>
                <span>FIG. 01</span>
              </div>
              <div className="round-stamp">DESIGN · DATA · DEVELOPMENT</div>
            </div>
          </div>

          <div className="hero-bottomline">
            <span>INFORMATION TECHNOLOGY</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </section>

        {/* ABOUT */}
        <section className="about-section section-wrap" id="about">
          <div className="section-label">
            <span>01 / THE INTRODUCTION</span>
            <span>A LITTLE ABOUT ME</span>
          </div>

          <div className="about-layout">
            <h2 className="editorial-heading">
              A curious mind,
              <br />
              <em>always in progress.</em>
            </h2>

            <div className="about-description">
              <p>
                I'm an Information Technology undergraduate at MLR Institute
                of Technology, Hyderabad. I enjoy exploring how technology
                works, building useful digital experiences and understanding
                the stories hidden in data.
              </p>
              <p>
                My interests include web development, programming and data
                analytics. I believe every project is an opportunity to learn
                something new.
              </p>

              <div className="about-note">
                <span className="note-star">✳</span>
                <span>
                  Currently learning, experimenting and occasionally
                  asking my code what it thinks it's doing.
                </span>
              </div>
            </div>
          </div>

          <div className="education-strip">
            <div>
              <span className="small-label">EDUCATION</span>
              <h3>Bachelor of Technology</h3>
            </div>
            <div>
              <span className="small-label">FIELD OF STUDY</span>
              <p>Information Technology</p>
            </div>
            <div>
              <span className="small-label">INSTITUTION</span>
              <p>MLR Institute of Technology</p>
            </div>
            <div>
              <span className="small-label">LOCATION</span>
              <p>Hyderabad, India</p>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="skills-section section-wrap" id="skills">
          <div className="section-label">
            <span>02 / THE TOOLKIT</span>
            <span>WHAT I WORK WITH</span>
          </div>

          <div className="skills-intro">
            <h2 className="editorial-heading">
              Skills & <em>expertise.</em>
            </h2>
            <p>
              A growing collection of tools, technologies and skills
              that help me turn ideas into reality.
            </p>
          </div>

          <div className="skills-list">
            {skillGroups.map((group) => (
              <div className="skill-row" key={group.number}>
                <span className="skill-number">{group.number}</span>
                <h3>{group.title}</h3>
                <div className="skill-items">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="skills-footnote">
            A work in progress — and happily so.
          </p>
        </section>

        {/* PROJECTS */}
        <section className="projects-section section-wrap" id="projects">
          <div className="section-label">
            <span>03 / THE SELECTED WORK</span>
            <span>IDEAS MADE TANGIBLE</span>
          </div>

          <div className="projects-heading">
            <h2 className="editorial-heading">
              Selected <em>projects.</em>
            </h2>
            <p>
              A selection of experiments, applications and creative
              work from my learning journey.
            </p>
          </div>

          <div className="projects-list">
            {projects.map((project) => (
              <article className="editorial-project" key={project.number}>
                <span className="project-index">{project.number}</span>

                <div className="project-main">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </div>

                <span className="project-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>

          <p className="projects-note">
            "It worked on my laptop. That's a start."
          </p>
        </section>

        {/* LEARNING JOURNEY */}
        <section className="journey-section section-wrap">
          <div className="section-label">
            <span>04 / THE JOURNEY</span>
            <span>ALWAYS EVOLVING</span>
          </div>

          <div className="journey-layout">
            <h2 className="editorial-heading">
              Learning is
              <br />
              <em>the whole point.</em>
            </h2>

            <div className="journey-copy">
              <span className="small-label">CURRENT FOCUS</span>
              <h3>Web Development & Data Analytics</h3>
              <p>
                Continuously strengthening my programming foundations,
                exploring frontend development and building my understanding
                of data analysis.
              </p>

              <div className="journey-divider"></div>

              <span className="small-label">INTERNSHIP PROJECTS</span>
              <h3>Oasis Infobyte</h3>
              <p>
                Working on web development and designing projects as part
                of the internship learning experience.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section section-wrap" id="contact">
          <div className="section-label">
            <span>05 / THE NEXT CHAPTER</span>
            <span>LET'S CONNECT</span>
          </div>

          <div className="contact-content">
            <p className="eyebrow">HAVE SOMETHING IN MIND?</p>
            <h2>
              Let's make
              <br />
              <em>something meaningful.</em>
            </h2>
            <p className="contact-description">
              Open to connecting, learning, collaborating and exploring
              new opportunities.
            </p>

            <a
              href="https://www.linkedin.com/in/srujana-elchalwar/"
              target="_blank"
              rel="noreferrer"
              className="contact-button"
            >
              CONNECT ON LINKEDIN <span>↗</span>
            </a>

            <p className="contact-joke">
              Good conversations welcome. Bug reports accepted reluctantly.
            </p>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <a href="#home" className="wordmark footer-wordmark">
          S<span>.</span>E
        </a>
        <p>Designed with curiosity. Built with persistence.</p>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
        <span className="copyright">
          © {new Date().getFullYear()} SRUJANA ELCHALWAR
        </span>
      </footer>
    </div>
  );
}

export default App;