import React from "react";
import "./App.css";
import ContactForm from "./Contact.jsx";
function App() {
  return (
    <>
      <header className="header" id="top">
        <nav className="nav container">
          <a className="brand" href="#top">
            MY LOGO
          </a>

          <ul className="nav-links">
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#skills">Skills</a>
            </li>
            <li>
              <a href="#projects">Projects</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="section hero" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="kicker">Front-End Developer</p>
              <h1 class="title">
                Hi, I'm <span className="accent">Ayuba Muhammed</span>
              </h1>
              <p className="lead">
                I build clean, responsive web interfaces with HTML & CSS (and
                I’m growing fast in JavaScript/React). My goal is to turn ideas
                into smooth user experiences.
              </p>
              <div className="hero-actions">
                <a className="btn primary" href="#projects">
                  View Projects
                </a>
                <a className="btn ghost" href="#contact">
                  Hire / Contact
                </a>
              </div>
            </div>

            <div className="hero-media" aria-label="Profile image placeholder">
              <div className="avatar">
                <span>
                  <img src="" alt="" />
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="section" id="about">
          <div className="container about">
            <h2 className="section-title">About</h2>
            <p className="section-text">
              I’m a front-end developer focused on building responsive websites
              that look good and work well on any device. I enjoy learning new
              tools fast and turning design into clean code with good structure
              and readability.
            </p>
            <div className="about-cards">
              <div className="mini-card">
                <h3>Focus</h3>
                <p>Responsive layouts, clean UI, and accessible structure.</p>
              </div>
              <div className="mini-card">
                <h3>Strength</h3>
                <p>Consistency in spacing, typography, and component reuse.</p>
              </div>
              <div className="mini-card">
                <h3>Goal</h3>
                <p>
                  Grow into full-stack with React + Node while shipping real
                  projects.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="section" id="skills">
          <div className="container">
            <h2 classname="section-title">Skills</h2>
            <p className="section-text">
              Here are the core skills I’m actively working with (and improving
              every week).
            </p>

            <div classname="skills-grid" role="list">
              <div className="skill" role="listitem">
                <h3>HTML</h3>
                <p>Semantic structure & accessible markup.</p>
              </div>
              <div className="skill" role="listitem">
                <h3>CSS</h3>
                <p>Layout, responsive design, and clean styling.</p>
              </div>
              <div className="skill" role="listitem">
                <h3>JavaScript</h3>
                <p>DOM basics, logic, and small interactive features.</p>
              </div>
              <div className="skill" role="listitem">
                <h3>React (learning)</h3>
                <p>Components, props, state, and clean project structure.</p>
              </div>
              <div className="skill" role="listitem">
                <h3>Git</h3>
                <p>Version control and clean project tracking.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="section" id="projects">
          <div className="container">
            <h2 className="section-title">Projects</h2>

            <div className="projects-grid">
              <article className="project">
                <div
                  className="project-media"
                  aria-label="Project 1 image placeholder"
                >
                  <span>
                    <img src="./src/assets/screenshot.png" alt="" />
                  </span>
                </div>
                <div class="project-body">
                  <h3>Project 01 — Portfolio</h3>
                  <p>
                    Personal portfolio landing page with responsive sections and
                    clean typography.
                  </p>
                  <a className="chip" href="#">
                    Live Demo
                  </a>
                  <a className="chip" href="#">
                    Source Code
                  </a>
                </div>
              </article>

              <article className="project">
                <div
                  className="project-media"
                  aria-label="Project 2 image placeholder"
                >
                  <span>
                    <img src="./src/assets/active-state.jpg" alt="" />
                  </span>
                </div>
                <div className="project-body">
                  <h3>Project 02 — Age Calculator (UI)</h3>
                  <p>
                    Simple age calculator UI with input fields and result
                    dsiplay.
                  </p>
                  <a className="chip" href="#">
                    Live Demo
                  </a>
                  <a className="chip" href="#">
                    Source Code
                  </a>
                </div>
              </article>

              <article className="project">
                <div
                  className="project-media"
                  aria-label="Project 3 image placeholder"
                >
                  <span>
                    <img src="/src/assets/desktop-design.jpg" alt="" />
                  </span>
                </div>
                <div className="project-body">
                  <h3>Project 03 — Order Summary card</h3>
                  <p>A simple order summary card UI with responsive design.</p>
                  <a className="chip" href="#">
                    Live Demo
                  </a>
                  <a className="chip" href="#">
                    Source Code
                  </a>
                </div>
              </article>

              <article className="project">
                <div
                  className="project-media"
                  aria-label="Project 4 image placeholder"
                >
                  <span>
                    <img src="/src/assets/desktop-designs.jpg" alt="" />
                  </span>
                </div>
                <div className="project-body">
                  <h3>Project 04 — Score-card component</h3>
                  <p>A simple score card component UI with rating.</p>
                  <a className="chip" href="#">
                    Live Demo
                  </a>
                  <a className="chip" href="#">
                    Source Code
                  </a>
                </div>
              </article>

              <article className="project">
                <div
                  className="project-media"
                  aria-label="Project 5 image placeholder"
                >
                  <span>
                    <img src="/src/assets/loginpage.png" alt="" />
                  </span>
                </div>
                <div className="project-body">
                  <h3>Project 05 — login Page</h3>
                  <p>simple login page UI with form field and submit button.</p>
                  <a className="chip" href="#">
                    Live Demo
                  </a>
                  <a className="chip" href="#">
                    Source Code
                  </a>
                </div>
              </article>

              <article className="project">
                <div
                  className="project-media"
                  aria-label="Project 6 image placeholder"
                >
                  <span>
                    <img src="/src/assets/desktop-design-ticket.jpg" alt="" />
                  </span>
                </div>
                <div className="project-body">
                  <h3>Project 06 —Ticket generator</h3>
                  <p>A simple ticket generator UI with form field.</p>
                  <a className="chip" href="#">
                    Live Demo
                  </a>
                  <a className="chip" href="#">
                    Source Code
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="section" id="contact">
          <div className="container contact">
            <h2 className="section-title">Contact</h2>
            <p className="section-text">Send a message or connect with me.</p>

            <div className="contact-grid">
              <div className="contact-card">
                <h3>Email</h3>
                <p>Ayubamuhammed186@gmail.com</p>
              </div>
              <div className="contact-card">
                <h3>Phone</h3>
                <p>+234 813 8797 493</p>
              </div>
              <div className="contact-card">
                <h3>Location</h3>
                <p>Nigeria</p>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container footer-row">
          <p>
            © <span class="year">2025</span> Ayuba Muhammed — All rights
            reserved.
          </p>
          <a className="back-top" href="#top">
            Back to top
          </a>
        </div>
      </footer>
    </>
  );
}

export default App;
