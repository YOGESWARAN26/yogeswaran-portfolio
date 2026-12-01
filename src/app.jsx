import { useEffect } from 'react'
import Navbar from './components/navbar.jsx'
import Footer from './components/footer.jsx'

const resumeHref = '/YOGESWARAN_B_Resume.pdf%20(1).pdf'
const email = 'ranjithabalraj1999@gmail.com'
const github = 'https://github.com/YOGESWARAN26'

const Arrow = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" /></svg>
const ArrowDown = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v14m0 0 5-5m-5 5-5-5" /></svg>
const SectionLabel = ({ number, children }) => <div className="section-label"><span>{number}</span><p>{children}</p></div>

function App() {
  useEffect(() => {
    const items = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) } }), { threshold: 0.1 })
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return <div className="site-shell"><Navbar /><main>
    <section className="hero" id="home">
      <div className="hero-rule" aria-hidden="true" />
      <div className="hero-meta">PORTFOLIO <span>01</span></div>
      <div className="hero-copy reveal"><p className="hero-eyebrow">YOGESWARAN B</p><h1>YOGESWARAN <em>B</em></h1><p className="hero-intro">Aspiring Python and Web Development Intern with foundational knowledge in Python, HTML, and CSS. Seeking an opportunity to apply problem-solving skills, gain hands-on experience in software development, and contribute to real-world projects.</p><div className="hero-actions"><a className="round-link" href="#projects">PROJECTS <Arrow /></a><a className="hero-resume" href={resumeHref} target="_blank" rel="noreferrer">VIEW RESUME</a></div></div>
      <div className="hero-image reveal"><div className="hero-image-frame"><img src="/images/yoges_profile_photo.png.png" alt="YOGESWARAN B" /></div><span className="image-index">THANJAVUR, TAMILNADU</span></div>
      <div className="hero-contact"><a href="tel:9361068426">9361068426</a><a href={`mailto:${email}`}>{email}</a></div>
    </section>

    <section className="about section-shell content-section" id="about"><SectionLabel number="01">CAREER OBJECTIVE</SectionLabel><div className="about-content reveal"><p className="display-copy">Aspiring Python and Web Development Intern with foundational knowledge in Python, HTML, and CSS. Seeking an opportunity to apply problem-solving skills, gain hands-on experience in software development, and contribute to real-world projects.</p></div></section>

    <section className="skills section-shell content-section" id="skills"><SectionLabel number="02">TECHNICAL SKILLS</SectionLabel><div className="skills-intro reveal"><h2>Technical<br /><em>Skills</em></h2></div><div className="skill-grid reveal"><article><span>01</span><h3>Programming Languages:</h3><p>Python (Intermediate), Java (Basics)</p></article><article><span>02</span><h3>Frontend Technologies:</h3><p>React.js, HTML5, CSS3, JavaScript</p></article><article><span>03</span><h3>Tools &amp; IDEs:</h3><p>VS Code, TensorFlow</p></article><article className="skill-wide"><span>04</span><h3>Concepts:</h3><p>Control Flow, Data Structures, Functions, File Handling, Modular Programming, OOP, JSON, Exception Handling, Collections, Comprehensions, Iterators &amp; Generators, Decorators, Regex</p></article></div></section>

    <section className="education section-shell content-section" id="education"><SectionLabel number="03">EDUCATION</SectionLabel><div className="education-card reveal"><p>Bachelor of Artificial Intelligence and Data Science</p><strong>KINGS College of Engineering, Pudukkottai, Tamil Nadu (2024-2028)</strong></div></section>

    <section className="experience section-shell content-section" id="experience"><SectionLabel number="04">INTERNSHIP EXPERIENCE</SectionLabel><div className="experience-list reveal"><article><p className="experience-role">Web Designing Intern</p><h3>MSME - Technology Development Centre (PPDC)</h3><ul><li>Designed responsive web pages using HTML and CSS, applying basic UI/UX principles.</li><li>Updated website content and gained practical experience in real-time web development workflows.</li></ul></article><article><p className="experience-role">Artificial Intelligence Intern</p><h3>NoviTech R&amp;D Private Limited.</h3><ul><li>Gained practical knowledge of AI concepts and real-world applications.</li><li>Developed technical and problem-solving skills through hands-on AI training.</li></ul></article></div></section>

    <section className="projects section-shell content-section" id="projects"><div className="projects-heading"><SectionLabel number="05">PROJECTS</SectionLabel><h2 className="reveal">Selected<br /><em>Project</em></h2></div><article className="project-card project-1 reveal"><div className="project-visual" aria-hidden="true"><div className="visual-grid" /><p>01</p><div className="visual-object"><i /><i /><i /></div></div><div className="project-details"><div><p className="project-kicker">SeismoSense</p><h3>SeismoSense - Earthquake Risk Prediction Web Application | SeismoSense Live Project</h3></div><ul className="project-description"><li>Developed a web-based application to predict earthquake risk based on user-input location</li><li>Implemented risk levels (Low, Medium, High) using JavaScript logic</li><li>Designed responsive UI using HTML and CSS</li><li>Deployed the project using Netlify</li></ul><div className="project-bottom"><a className="project-live" href="https://seismosense.netlify.app/" target="_blank" rel="noreferrer">SeismoSense Live Project <Arrow /></a></div></div></article></section>

    <section className="certifications section-shell content-section" id="certifications"><SectionLabel number="06">CERTIFICATIONS</SectionLabel><div className="certification-list reveal"><article><span>01</span><p>Web Designing Certification - MSME Technology Development Centre (PPDC)</p></article><article><span>02</span><p>Artificial Intelligence Certification - NoviTech R&amp;D Private Limited</p></article></div></section>

    <section className="strengths section-shell content-section" id="strengths"><SectionLabel number="07">STRENGTHS</SectionLabel><div className="strength-list reveal"><span>Problem-solving ability</span><span>Continuous learner</span><span>Attention to detail</span><span>Team collaboration</span></div></section>

    <section className="soft-skills section-shell content-section" id="soft-skills"><SectionLabel number="08">SOFT SKILLS</SectionLabel><p className="soft-copy reveal">Adaptability | Time Management | Critical Thinking | Collaboration</p></section>

    <section className="resume" id="resume"><div className="resume-inner section-shell"><SectionLabel number="RESUME">YOGESWARAN B</SectionLabel><div className="resume-main reveal"><p className="resume-ornament">R</p><h2>Resume</h2><div className="resume-actions"><a className="button button-mint" href={resumeHref} target="_blank" rel="noreferrer">View Resume <Arrow /></a><a className="button button-outline" href={resumeHref} download="YOGESWARAN_B_Resume.pdf">Download Resume <ArrowDown /></a></div></div></div></section>

    <section className="contact section-shell" id="contact"><SectionLabel number="CONTACT">YOGESWARAN B</SectionLabel><div className="contact-main reveal"><h2>Thanjavur, <em>Tamilnadu</em></h2><a className="contact-email" href={`mailto:${email}`}>{email} <Arrow /></a></div><div className="contact-meta"><a href="tel:9361068426"><span>PHONE</span><strong>9361068426</strong><Arrow /></a><a href={github} target="_blank" rel="noreferrer"><span>GITHUB</span><strong>https://github.com/YOGESWARAN26</strong><Arrow /></a></div></section>
  </main><Footer /></div>
}

export default App
