export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <p className="section-description">
            I&apos;m a passionate full-stack developer focused on building responsive and user-friendly web applications. 
            While I&apos;m early in my professional journey, I&apos;ve developed strong skills in React, Node.js, 
            and modern web technologies through hands-on projects and continuous learning.
          </p>
        </div>
        <div className="about-content">
          <div className="about-text">
            <h3 className="about-heading">My Journey</h3>
            <p className="about-paragraph">
              I started as a self-taught developer, building passion projects and sharpening my skills through hands-on experience. 
              Along the way, I&apos;ve collaborated on real-world applications—from simple websites to dynamic tools—and discovered a love 
              for turning complex problems into clean, functional solutions. Each project has fueled my curiosity and commitment to 
              becoming a better developer.
            </p>
            <p className="about-paragraph">
              When I&apos;m not coding, you&apos;ll find me exploring new technologies, contributing to open source projects, or playing video games. 
              I believe in continuous learning and staying up-to-date with the latest industry trends.
            </p>
          </div>
          <div className="about-services">
            <h3 className="about-heading">What I Do</h3>
            <div className="services-list">
              <div className="service-item">
                <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="16,18 22,12 16,6"/>
                  <polyline points="8,6 2,12 8,18"/>
                </svg>
                <div className="service-content">
                  <h4 className="service-title">Full Stack Development</h4>
                  <p className="service-description">Building scalable web applications from frontend to backend</p>
                </div>
              </div>
              <div className="service-item">
                <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                <div className="service-content">
                  <h4 className="service-title">UI/UX Design</h4>
                  <p className="service-description">Creating intuitive and beautiful user interfaces</p>
                </div>
              </div>
              <div className="service-item">
                <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <ellipse cx="12" cy="5" rx="9" ry="3"/>
                  <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
                  <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
                </svg>
                <div className="service-content">
                  <h4 className="service-title">Database Design</h4>
                  <p className="service-description">Architecting efficient and scalable database solutions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}