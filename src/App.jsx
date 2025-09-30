import React, { useRef, useEffect, useState } from 'react';
import './index.css';
import profileImage from './assets/20250105_205344.png';
import profileVideo from './assets/V1.mp4';
import resumePdf from './assets/Sudhanshu_Sunil_Deshmukh.pdf';
import lorPdf from './assets/Sudhanshu Recommendation letter-{igebra.ai} .pdf';
import igIcon from './assets/Instagram_icon.png.webp';
import liIcon from './assets/LinkedIn_icon.svg.webp';

function App() {
  const aboutSectionRef = useRef(null);
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [showContactMenu, setShowContactMenu] = useState(false);
  const contactMenuRef = useRef(null);
  const headerRef = useRef(null);

  // Play/pause the about video when the section enters/leaves the viewport
  useEffect(() => {
    const sectionEl = aboutSectionRef.current;
    const videoEl = videoRef.current;
    if (!sectionEl || !videoEl) return;

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Try to autoplay; browsers only allow autoplay if muted or after interaction
          videoEl.play().catch(() => {});
        } else {
          videoEl.pause();
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, {
      root: null,
      threshold: 0.35,
    });

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, []);

  // Toggle header 'scrolled' class for stronger glass on scroll
  useEffect(() => {
    const onScroll = () => {
      const h = headerRef.current;
      if (!h) return;
      if (window.scrollY > 10) h.classList.add('scrolled');
      else h.classList.remove('scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Global scroll-reveal for elements with [data-reveal]
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const el = entry.target;
        if (entry.isIntersecting) {
          const delay = el.getAttribute('data-reveal-delay');
          if (delay) {
            el.style.transitionDelay = `${parseInt(delay, 10)}ms`;
          }
          el.classList.add('is-revealed');
          io.unobserve(el);
        }
      });
    }, { threshold: 0.15 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Close contact dropdown on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!contactMenuRef.current) return;
      if (!contactMenuRef.current.contains(e.target)) {
        setShowContactMenu(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setShowContactMenu(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  // Smooth scroll with controllable duration (slower than default CSS smooth)
  const scrollToAbout = (duration = 1400) => {
    const target = aboutSectionRef.current;
    if (!target) return;
    const start = window.scrollY || window.pageYOffset;
    const end = start + target.getBoundingClientRect().top - 60; // offset for header
    const distance = end - start;
    let startTime = null;

    const easeInOutQuad = (t) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t);

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = easeInOutQuad(progress);
      window.scrollTo(0, start + distance * eased);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  return (
    <div className="portfolio-container">
      {/* Header */}
      <header className="header" ref={headerRef}>
        <div className="header-content">
          <div className="logo">
            <h1>Sudhanshu Deshmukh</h1>
          </div>
          <nav className="nav">
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToAbout(1600);
              }}
            >
              About me
            </a>
            <button
              type="button"
              className="link-btn"
              onClick={() => window.open(resumePdf, '_blank', 'noopener,noreferrer')}
            >
              Resume
            </button>
            <button
              type="button"
              className="link-btn"
              onClick={() => window.open(lorPdf, '_blank', 'noopener,noreferrer')}
            >
              LOR
            </button>
            <div className="contact-btn-wrapper" ref={contactMenuRef}>
              <button
                type="button"
                className="contact-btn"
                onClick={() => setShowContactMenu((v) => !v)}
                aria-expanded={showContactMenu}
                aria-haspopup="menu"
              >
                Get in touch!
              </button>
              {showContactMenu && (
                <div className="contact-menu" role="menu">
                  <a
                    className="contact-menu-item"
                    href="mailto:sudhanshudeshmukh05@gmail.com"
                    onClick={() => setShowContactMenu(false)}
                    role="menuitem"
                  >
                    Mail
                  </a>
                  <a
                    className="contact-menu-item"
                    href="tel:9665346803"
                    onClick={() => setShowContactMenu(false)}
                    role="menuitem"
                  >
                    Call
                  </a>
                </div>
              )}
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="portfolio-title" data-reveal="fade-down">
            <h1>PORTFOLIO</h1>
            <div className="portfolio-repeated">
              <span>PORTFOLIO</span>
              <span>PORTFOLIO</span>
              <span>PORTFOLIO</span>
            </div>
          </div>

          <div className="profile-image-container" data-reveal="fade-right" data-reveal-delay="100">
            <div className="profile-image">
              <img src={profileImage} alt="Profile" className="profile-img" />
              <div className="star-decoration top-left">★</div>
              <div className="star-decoration bottom-right">★</div>
            </div>
          </div>

          <div className="hero-right" data-reveal="fade-left" data-reveal-delay="200">
            <div className="social-links">
              <a
                href="https://www.instagram.com/rollcamerasudh?igsh=MXdwZDBmbTlpamg2aw=="
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Instagram - rollcamerasudh"
              >
                <img src={igIcon} alt="Instagram" className="social-icon" />
                <span className="social-handle">@rollcamerasudh</span>
              </a>
              <a
                href="https://www.linkedin.com/in/sudhanshudeshmukh05"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="LinkedIn - Sudhanshu Deshmukh"
              >
                <img src={liIcon} alt="LinkedIn" className="social-icon" />
                <span className="social-handle">Sudhanshu Deshmukh</span>
              </a>
            </div>
          </div>
        </div>

        <div className="about-snippet">
          <p>Results-driven Software Engineer with hands-on experience in developing enterprise-grade software, websites, and mobile applications. Skilled at leveraging AI tools and automation platforms to independently build end-to-end projects.</p>
        </div>

      </section>

      {/* About Me Section */}
      <section id="about" className="about" ref={aboutSectionRef}>
        <div className="about-content">
          <div className="about-left" data-reveal="fade-up">
            <h2>About Me</h2>
            <p>I'm a passionate Software Engineer with expertise in Artificial Intelligence and Full-Stack Development.
I specialize in building scalable enterprise applications, AI-powered solutions, and mobile applications.
With a strong foundation in both AI/ML technologies and modern development frameworks, I bridge the gap between cutting-edge AI and practical software solutions.
I enjoy solving complex problems and turning innovative ideas into robust, user-friendly applications.
My experience spans from GenAI integration to Docker containerization and agile development methodologies.
Whether it's developing CRM systems, AI content platforms, or enterprise software, I strive to deliver high-quality solutions that drive business value.</p>
            
          </div>
          <div className="about-right" data-reveal="fade-up" data-reveal-delay="100">
            <div className="profile-picture-container" data-reveal="zoom-in">
              <div className="profile-picture">
                <video
                  ref={videoRef}
                  src={profileVideo}
                  className="profile-img-clear"
                  loop
                  playsInline
                  muted={isMuted}
                  // do not set autoPlay attribute to avoid console warnings; we control via IntersectionObserver
                />
  
                <button
                  type="button"
                  className="mute-toggle-btn"
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  onClick={() => {
                    const next = !isMuted;
                    setIsMuted(next);
                    if (videoRef.current) {
                      videoRef.current.muted = next;
                      if (!next) {
                        // Attempt to play with audio if the section is in view/user interacted
                        videoRef.current.play().catch(() => {});
                      }
                    }
                  }}
                >
                  {isMuted ? 'Unmute' : 'Mute'}
                </button>
              </div>
              
            </div>
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section className="resume" id="resume">
        <div className="resume-title">
          <h1>RESUME</h1>
          <h1>RESUME</h1>
        </div>

        <div className="resume-content resume-grid">
          {/* Professional Summary */}
          <section className="card span-2" data-reveal="fade-up">
            <h3>Professional Summary</h3>
            <p>Results-driven Software Engineer with hands-on experience in developing enterprise-grade software, websites, and mobile applications. Specialized in AI/ML integration, full-stack development, and automation solutions. Proven track record of delivering innovative projects under tight deadlines with measurable business impact.</p>
          </section>

          {/* Education */}
          <section className="card" data-reveal="fade-up" data-reveal-delay="50">
            <h3>Education</h3>
            <ul className="bulleted">
              <li>
                <strong>B.Tech in Artificial Intelligence - GH Raisoni College of Engineering and Management (2020 - 2024)</strong>
                <div>CGPA: 8.23/10</div>
                <div>Key Coursework: Machine Learning, Deep Learning, NLP, DSA, DBMS, Software Engineering</div>
              </li>
              <li>
                <strong>Honors in Data Science - GH Raisoni College of Engineering and Management (2022 - 2024)</strong>
                <div>Specialization: Advanced Data Analytics, Statistical Modeling, Big Data, Data Visualization</div>
              </li>
            </ul>
          </section>

          {/* Professional Experience */}
          <section className="card" data-reveal="fade-up" data-reveal-delay="100">
            <h3>Professional Experience</h3>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-header">
                  <strong>Software Engineer - RBRICKKS Technology, Pune</strong>
                  <span>(May 2025 - Present)</span>
                </div>
                <ul>
                  <li>Designing and developing custom enterprise software solutions for clients across automotive and real estate industries</li>
                  <li>Built AI-powered automation solutions integrating GenAI models for enhanced development efficiency</li>
                  <li>Collaborated with cross-functional teams to ensure high-quality, scalable, and secure deployments</li>
                  <li>Led end-to-end project development from requirement analysis to production deployment</li>
                </ul>
                <div className="tags">Technologies: <span className="tag">Enterprise Software</span><span className="tag">GenAI Integration</span><span className="tag">Team Collaboration</span></div>
              </div>
              <div className="timeline-item">
                <div className="timeline-header">
                  <strong>AI Intern - igebra.ai</strong>
                  <span>(June 2024 - May 2025)</span>
                </div>
                <ul>
                  <li>Developed GenAI applications integrating cutting-edge AI models for educational platforms</li>
                  <li>Created AI-powered content solutions, boosting platform reach and user interaction by 30%</li>
                  <li>Worked with Vercel V0 technologies, deploying innovative projects with seamless workflows</li>
                  <li>Conducted iterative improvements on AI-driven tools to enhance user experience and performance</li>
                  <li>Leveraged agile methodologies for efficient project delivery within tight deadlines</li>
                </ul>
                <div className="tags">Technologies: <span className="tag">GenAI Models</span><span className="tag">Vercel V0</span><span className="tag">Agile</span></div>
              </div>
              <div className="timeline-item">
                <div className="timeline-header">
                  <strong>Software Intern - PhoenixGen Systems Pvt Ltd, Pune</strong>
                  <span>(Dec 2023 - June 2024)</span>
                </div>
                <ul>
                  <li>Developed and integrated GenAI models using Docker containers and Flutterflow for front-end enhancements</li>
                  <li>Reduced app load times by 40% and boosted user engagement by 25% within three months</li>
                  <li>Utilized Docker for version control and dependency management across environments, enhancing consistency by 50%</li>
                  <li>Created and managed custom Dockerfiles, reducing build times by 20%</li>
                  <li>Optimized Docker images reducing size by 35% and improving application performance</li>
                </ul>
                <div className="tags">Technologies: <span className="tag">Docker</span><span className="tag">Flutterflow</span><span className="tag">GenAI</span></div>
              </div>
            </div>
          </section>

          {/* Key Projects */}
          <section className="card" data-reveal="fade-up" data-reveal-delay="150">
            <h3>Key Projects</h3>
            <div className="project">
              <strong>Real Estate CRM (Mobile Application) - Aug 2024 - Present</strong>
              <ul>
                <li>Comprehensive mobile-only CRM with role-based access, call recording, real-time updates, and time tracking</li>
                <li>Integrated customer/lead management with performance scoring and reporting dashboards</li>
                <li>Responsive UI with seamless experience across mobile devices</li>
              </ul>
              <div className="tags">Tech Stack: <span className="tag">React Native</span><span className="tag">Node.js/Express</span><span className="tag">MySQL</span><span className="tag">AI-assisted Dev</span></div>
            </div>
            <div className="project">
              <strong>AI-Powered Content Platform - Educational Sector</strong>
              <ul>
                <li>GenAI-integrated content generation system with automated workflows improving efficiency by 40%</li>
                <li>Built engagement features resulting in 30% increased platform interaction</li>
                <li>Deployed scalable solutions using modern cloud infrastructure</li>
              </ul>
              <div className="tags">Tech Stack: <span className="tag">GenAI APIs</span><span className="tag">Python</span><span className="tag">Cloud Deployment</span><span className="tag">Content Mgmt</span></div>
            </div>
          </section>

          {/* Core Technical Skills */}
          <section className="card span-2" data-reveal="fade-up" data-reveal-delay="100">
            <h3>Core Technical Skills</h3>
            <div className="skills-grid">
              <div>
                <h4>Programming Languages</h4>
                <div className="chips">
                  <span className="chip">Python (Expert)</span>
                  <span className="chip">Java (Advanced)</span>
                  <span className="chip">JavaScript (Advanced)</span>
                  <span className="chip">SQL (Advanced)</span>
                  <span className="chip">HTML/CSS (Proficient)</span>
                </div>
              </div>
              <div>
                <h4>AI/ML Technologies</h4>
                <div className="chips">
                  <span className="chip">Machine Learning</span>
                  <span className="chip">PyTorch</span>
                  <span className="chip">GenAI Integration</span>
                  <span className="chip">NLP</span>
                  <span className="chip">Data Analysis</span>
                  <span className="chip">Keras</span>
                  <span className="chip">Pandas</span>
                  <span className="chip">NumPy</span>
                </div>
              </div>
              <div>
                <h4>Web & Mobile</h4>
                <div className="chips">
                  <span className="chip">React Native</span>
                  <span className="chip">Node.js/Express</span>
                  <span className="chip">Full-Stack Dev</span>
                  <span className="chip">MySQL</span>
                </div>
              </div>
              <div>
                <h4>Tools & Platforms</h4>
                <div className="chips">
                  <span className="chip">Git & GitHub</span>
                  <span className="chip">Docker</span>
                  <span className="chip">Linux</span>
                  <span className="chip">Vercel</span>
                </div>
              </div>
              <div>
                <h4>Cloud & Deployment</h4>
                <div className="chips">
                  <span className="chip">AWS</span>
                  <span className="chip">Docker Containers</span>
                  <span className="chip">CI/CD Pipelines</span>
                  <span className="chip">Cloud Deployment</span>
                </div>
              </div>
              <div>
                <h4>Data Science Tools</h4>
                <div className="chips">
                  <span className="chip">Pandas</span>
                  <span className="chip">NumPy</span>
                  <span className="chip">Keras</span>
                  <span className="chip">Data Visualization</span>
                </div>
              </div>
            </div>
          </section>

          {/* Achievements */}
          <section className="card" data-reveal="fade-up" data-reveal-delay="100">
            <h3>Key Achievements & Metrics</h3>
            <div className="metrics-grid">
              <div className="metric"><strong>40%</strong><span>Reduction in app load times</span></div>
              <div className="metric"><strong>30%</strong><span>Boost in platform engagement</span></div>
              <div className="metric"><strong>50%</strong><span>Improved deployment consistency</span></div>
              <div className="metric"><strong>35%</strong><span>Smaller Docker images</span></div>
              <div className="metric"><strong>25%</strong><span>Engagement increase (3 months)</span></div>
              <div className="metric"><strong>20%</strong><span>Faster build times</span></div>
            </div>
          </section>

          {/* Areas of Expertise */}
          <section className="card" data-reveal="fade-up" data-reveal-delay="100">
            <h3>Areas of Expertise</h3>
            <ul className="bulleted">
              <li><strong>GenAI Integration:</strong> Advanced AI model integration and automation solutions for enterprise apps</li>
              <li><strong>Mobile Development:</strong> Cross-platform mobile apps with native performance and UX</li>
              <li><strong>Enterprise Solutions:</strong> Scalable enterprise software and CRM systems</li>
              <li><strong>Performance Optimization:</strong> System efficiency improvements with measurable results</li>
            </ul>
          </section>

          {/* Professional Skills */}
          <section className="card" data-reveal="fade-up" data-reveal-delay="100">
            <h3>Professional Skills</h3>
            <div className="chips">
              <span className="chip">Problem-Solving</span>
              <span className="chip">Team Management</span>
              <span className="chip">Agile Methodologies</span>
              <span className="chip">Client Communication</span>
              <span className="chip">Project Leadership</span>
              <span className="chip">Cross-functional Collaboration</span>
              <span className="chip">Requirements Analysis</span>
              <span className="chip">Quality Assurance</span>
              <span className="chip">Performance Testing</span>
              <span className="chip">Code Review & Mentoring</span>
            </div>
          </section>

          {/* Industry Experience */}
          <section className="card" data-reveal="fade-up" data-reveal-delay="100">
            <h3>Industry Experience</h3>
            <div className="chips">
              <span className="chip">Automotive Industry</span>
              <span className="chip">Real Estate</span>
              <span className="chip">Education Technology</span>
              <span className="chip">Enterprise Software</span>
            </div>
          </section>
        </div>
      </section>
    </div>
  )
}

export default App
