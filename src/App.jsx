import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import image from "./assets/Profile.jpg"
// Scroll Reveal Component
const RevealOnScroll = ({ children }) => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);
  
    useEffect(() => {
        const scrollObserver = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                scrollObserver.unobserve(entry.target);
            }
        });
        if (ref.current) scrollObserver.observe(ref.current);
        return () => { if (ref.current) scrollObserver.unobserve(ref.current); };
    }, []);
  
    return (
        <div ref={ref} className={`reveal-item ${isVisible ? 'visible' : ''}`}>
            {children}
        </div>
    );
};

function App() {
  const portfolioData = {
    name: "Hariram",
    role: "Frontend Developer",
    bio: "I build accessible, pixel-perfect, and performant web experiences.",
    // REPLACE THIS URL WITH YOUR OWN IMAGE PATH
    imgUrl: "https://i.pravatar.cc/400?img=12", 
    skills: ["React", "JavaScript", "CSS3", "Node.js", "Git"],
    projects: [
      {
        id: 1,
        title: "E-Commerce Dashboard",
        description: "A comprehensive dashboard for managing products and orders.",
        tags: ["React", "Chart.js"],
        link: "#"
      },
      {
        id: 2,
        title: "Task Management App",
        description: "A drag-and-drop productivity tool for teams.",
        tags: ["React", "Redux", "Firebase"],
        link: "#"
      },
      {
        id: 3,
        title: "Weather Forecast",
        description: "Real-time weather tracking using OpenWeather API.",
        tags: ["JavaScript", "API Integration"],
        link: "#"
      }
    ]
  };

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">{portfolioData.name}.</div>
        <div className={`menu-toggle ${isMenuOpen ? 'open' : ''}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <li><a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a></li>
          <li><a href="#about" onClick={() => setIsMenuOpen(false)}>About</a></li>
          <li><a href="#projects" onClick={() => setIsMenuOpen(false)}>Projects</a></li>
          <li><a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
        </ul>
      </nav>

      <section id="home" className="hero-section">
        <div className="hero-container">
            {/* Text Side */}
            <div className="hero-content">
                <h1>Hi, I'm <span className="highlight">{portfolioData.name}</span></h1>
                <h2>{portfolioData.role}</h2>
                <p className="hero-bio">{portfolioData.bio}</p>
                <div className="hero-buttons">
                    <a href="#projects" className="btn primary">View Work</a>
                    <a href="#contact" className="btn secondary">Contact Me</a>
                </div>
            </div>
            
            {/* Image Side */}
            <div className="hero-img-wrapper">
                <img 
                    src={image} 
                    alt="Profile" 
                    className="profile-img"
                />
                <div className="img-bg-blur"></div>
            </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container">
          <RevealOnScroll>
            <h2 className="section-title">About & Skills</h2>
            <div className="skills-grid">
              {portfolioData.skills.map((skill, index) => (
                <div key={index} className="skill-card">{skill}</div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section id="projects" className="section bg-light">
        <div className="container">
          <RevealOnScroll>
            <h2 className="section-title">Featured Projects</h2>
            <div className="projects-grid">
              {portfolioData.projects.map((project) => (
                <div key={project.id} className="project-card">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tags">
                    {project.tags.map((tag, i) => <span key={i} className="tag">{tag}</span>)}
                  </div>
                  <a href={project.link} className="project-link">View Project →</a>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container contact-container">
          <RevealOnScroll>
            <h2 className="section-title">Get In Touch</h2>
            <p>Currently open for new opportunities.</p>
            <a href="mailto:hariram@example.com" className="btn primary">Say Hello</a>
            <div className="social-links">
              <a href="#">GitHub</a>
              <a href="#">LinkedIn</a>
              <a href="#">Twitter</a>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <footer>
        <p>© {new Date().getFullYear()} {portfolioData.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;