export default function Resume() {
  return (
    <section id="resume" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Resume</h2>
          <p className="section-description">
            My professional experience, education, and achievements.
          </p>
        </div>
        <div className="resume-content">
          <div className="resume-column">
            <h3 className="resume-heading">
              <svg className="resume-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                <line x1="8" y1="21" x2="16" y2="21"/>
                <line x1="12" y1="17" x2="12" y2="21"/>
              </svg>
              Experience
            </h3>
            <div className="experience-list">
              <div className="experience-item">
                <h4 className="experience-title">Web Developer</h4>
                <p className="experience-company">Personal Project / Freelance</p>
                <ul className="experience-details">
                  <li>Designed and developed a full featured web application using React and Node.js</li>
                  <li>Deployed the app using Vercel and maintained its functionality</li>
                  <li>Implemented user authentication and responsive UI</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="resume-column">
            <h3 className="resume-heading">
              <svg className="resume-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                <path d="M6 12v5c3 3 9 3 12 0v-5"/>
              </svg>
              Education
            </h3>
            <div className="education-item">
              <h4 className="education-title">Bachelor of Information Technology</h4>
              <p className="education-school">Gordon College • 2023 - Present</p>
              <p className="education-description">
                Consistent Dean Lister
              </p>
            </div>

            <h3 className="resume-heading">
              <svg className="resume-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
                <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
                <path d="M4 22h16"/>
                <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
                <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
                <path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/>
              </svg>
              Achievements
            </h3>
            <div className="achievements-list">
              <div className="achievement-item">
                <h4 className="achievement-title">CCNA: Introduction to Networks</h4>
                <p className="achievement-org">Networking • 2025</p>
              </div>
            </div>
          </div>
        </div>
        <div className="resume-download">
          <a href="/resume.pdf" target="_blank" className="btn btn-primary">
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7,10 12,15 17,10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Download Full Resume
          </a>
        </div>
      </div>
    </section>
  )
}