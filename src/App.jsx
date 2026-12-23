
import { useState, useEffect } from "react";
import { Mail, Moon, Sun, ArrowUpRight, Code2, BrainCircuit, GraduationCap, Award, GitPullRequest, Menu, X, Sparkles, ChevronRight, ExternalLink } from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import "./App.css";

const projects = [
  {
    number: "01",
    title: "RetinaSure",
    category: "Deep Learning · Medical Imaging",
    description:
      "An explainable and uncertainty-aware deep learning framework for reliable diabetic retinopathy grading using retinal fundus images.",
    technologies: ["PyTorch", "MobileViT", "Computer Vision", "Grad-CAM"],
    github: "https://github.com/Divyanshi-kumari/RetinaSure",
  },
  {
    number: "02",
    title: "WasteX",
    category: "Machine Learning · Computer Vision",
    description:
      "A waste classification system exploring cross-dataset generalization and confidence calibration of MobileNetV2 for more reliable waste recognition.",
    technologies: ["Python", "TensorFlow", "MobileNetV2", "Flask", "React"],
    github:
      "https://github.com/Divyanshi-kumari/AI-Powered-Waste-Management-System",
  },
  {
    number: "03",
    title: "Hindi Evidence Retrieval",
    category: "NLP · Information Retrieval",
    description:
      "A Hindi evidence retrieval and fact-verification project combining lexical and semantic search to identify relevant evidence from Hindi news content.",
    technologies: ["Python", "MuRIL", "BM25", "SBERT", "NLP"],
    github: "https://github.com/Divyanshi-kumari/hindifact-ai",
  },
  {
    number: "04",
    title: "Demand Forecasting System",
    category: "Data Science · Predictive Analytics",
    description:
      "A data science project focused on analysing historical demand patterns and estimating future demand to support informed planning and decision-making.",
    technologies: ["Python", "Data Analysis", "Machine Learning"],
    github: "https://github.com/Divyanshi-kumari/Demand-Forecasting-System",
  },
];

const skillGroups = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["C++", "Python", "Java", "JavaScript", "SQL"],
  },
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "NLP",
      "Data Science",
    ],
  },
  {
    title: "Development & Tools",
    icon: Code2,
    skills: [
      "React",
      "Flask",
      "Git",
      "GitHub",
      "TensorFlow",
      "PyTorch",
    ],
  },
];

const achievements = [
  {
    icon: GraduationCap,
    title: "Operating System Fundamentals",
    subtitle: "NPTEL · Elite Certification",
    description:
      "Completed the NPTEL course in Operating System Fundamentals with Elite certification.",
  },
  {
    icon: Code2,
    title: "Programming in Java",
    subtitle: "NPTEL · Elite Certification",
    description:
      "Successfully completed the NPTEL Java Programming course with Elite certification.",
  },
  {
    icon: GitPullRequest,
    title: "GirlScript Summer of Code",
    subtitle: "Open Source Contributor · GSSoC",
    description:
      "Merged 7 pull requests across 4 open-source projects, contributing to practical code improvements, including input sanitization and authentication rate limiting.",
  },
];

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("portfolio-theme") === "dark";
  });

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      darkMode ? "dark" : "light"
    );

    localStorage.setItem(
      "portfolio-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  const closeMenu = () => setMenuOpen(false);

  const navItems = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Achievements",
    "Contact",
  ];

  return (
    <div className="website">

      {/* NAVIGATION */}

      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          DK<span>.</span>
        </a>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="theme-button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>

        {/* HOME SECTION */}

        <section id="home" className="hero section-container">

          <div className="hero-content">

            <div className="availability">
              <span className="green-dot"></span>
              COMPUTER SCIENCE STUDENT
            </div>

            <p className="hero-intro">Hello, I'm</p>

            <h1>
              Divyanshi
              <span> Kumari.</span>
            </h1>

            <h2>
              AI/ML Enthusiast & Software Developer
            </h2>

            <p className="hero-description">
              I am a Computer Science student passionate about
              building intelligent solutions, exploring emerging
              technologies, and solving real-world problems through
              software and data-driven innovation.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Work <ArrowUpRight size={17} />
              </a>

              <a href="#contact" className="secondary-button">
                Let's Connect
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/Divyanshi-kumari"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/divyanshi-kumari-410004368/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:divyanshik152@gmail.com"
                aria-label="Email"
              >
                <Mail />
              </a>
            </div>

          </div>

          <div className="hero-visual">

            <div className="visual-card">

              <div className="visual-top">
                <span>MY PROFILE</span>
                <Sparkles size={20} />
              </div>

              <div className="profile-circle">
                DK
              </div>

              <h3>Curious Mind.</h3>
              <h3 className="muted-heading">
                Creative Problem Solver.
              </h3>

              <p>
                Learning, building and growing through technology.
              </p>

              <div className="visual-stats">
                <div>
                  <strong>8.70</strong>
                  <span>CGPA</span>
                </div>

                <div>
                  <strong>AI + SWE</strong>
                  <span>INTERESTS</span>
                </div>
              </div>

            </div>

            <div className="floating-tag tag-one">
              <BrainCircuit size={17} /> AI / ML
            </div>

            <div className="floating-tag tag-two">
              <Code2 size={17} /> Development
            </div>

          </div>

        </section>

        {/* ABOUT SECTION */}

        <section id="about" className="section-container section-padding">

          <div className="section-heading">
            <span className="section-label">01 / ABOUT ME</span>
            <h2>Getting to know me.</h2>
            <p>
              A little about my academic journey and what drives me.
            </p>
          </div>

          <div className="about-grid">

            <div className="about-text">
              <h3>
                Passionate about technology.
                <span> Driven by curiosity.</span>
              </h3>

              <p>
                I am currently pursuing a Bachelor of Technology
                in Computer Science and Engineering with a
                specialisation in Data Science at Manipal University
                Jaipur.
              </p>

              <p>
                I enjoy exploring Artificial Intelligence and
                Machine Learning, strengthening my problem-solving
                abilities through Data Structures and Algorithms,
                and developing practical software solutions.
              </p>

              <p>
                My goal is to continuously learn, contribute to
                meaningful projects, and grow as a software
                developer and AI/ML engineer.
              </p>
            </div>

            <div className="education-card">

              <div className="education-icon">
                <GraduationCap size={25} />
              </div>

              <span className="card-label">EDUCATION</span>

              <h3>
                B.Tech in Computer Science and Engineering
                (Data Science)
              </h3>

              <p>Manipal University Jaipur</p>

              <div className="cgpa-display">
                <span>Current CGPA</span>
                <strong>8.70<span>/10</span></strong>
              </div>

              <div className="interest-list">
                <span>AREAS OF INTEREST</span>
                <div>
                  {["AI / ML", "Deep Learning", "DSA in C++", "Software Development"].map(
                    (interest) => (
                      <span className="interest-chip" key={interest}>
                        {interest}
                      </span>
                    )
                  )}
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* SKILLS SECTION */}

        <section id="skills" className="section-container section-padding">

          <div className="section-heading">
            <span className="section-label">02 / MY SKILLS</span>
            <h2>Technologies I work with.</h2>
            <p>
              Tools and technologies I use to learn, build and create.
            </p>
          </div>

          <div className="skills-grid">

            {skillGroups.map((group) => {
              const Icon = group.icon;

              return (
                <div className="skill-card" key={group.title}>

                  <div className="skill-icon">
                    <Icon size={23} />
                  </div>

                  <h3>{group.title}</h3>

                  <div className="skill-tags">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>

                </div>
              );
            })}

          </div>
        </section>

        {/* PROJECTS SECTION */}

        <section id="projects" className="section-container section-padding">

          <div className="section-heading">
            <span className="section-label">03 / PROJECTS</span>
            <h2>Things I've been building.</h2>
            <p>
              Selected work combining research, machine learning
              and practical software development.
            </p>
          </div>

          <div className="projects-grid">

            {projects.map((project) => (

              <article className="project-card" key={project.number}>

                <div className="project-card-top">
                  <span className="project-number">
                    {project.number}
                  </span>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <ArrowUpRight size={20} />
                  </a>
                </div>

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-footer"
                >
                  View on GitHub <ExternalLink size={15} />
                </a>

              </article>

            ))}

          </div>
        </section>

        {/* ACHIEVEMENTS SECTION */}

        <section
          id="achievements"
          className="section-container section-padding"
        >

          <div className="section-heading">
            <span className="section-label">04 / ACHIEVEMENTS</span>
            <h2>Learning and contributing.</h2>
            <p>
              Certifications, continuous learning and open-source
              contributions.
            </p>
          </div>

          <div className="achievements-list">

            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;

              return (
                <div className="achievement-card" key={achievement.title}>

                  <div className="achievement-icon">
                    <Icon size={24} />
                  </div>

                  <div className="achievement-content">
                    <span>ACHIEVEMENT 0{index + 1}</span>
                    <h3>{achievement.title}</h3>
                    <h4>{achievement.subtitle}</h4>
                    <p>{achievement.description}</p>
                  </div>

                  <ChevronRight className="achievement-arrow" />

                </div>
              );
            })}

          </div>

          <div className="opensource-note">
            <GitPullRequest size={22} />
            <div>
              <strong>Open-source contribution highlights</strong>
              <p>
                7 merged PRs across 4 projects through GSSoC,
                with contributions involving input validation
                and authentication security improvements.
              </p>
            </div>
          </div>

        </section>

        {/* CONTACT SECTION */}

        <section id="contact" className="section-container section-padding">

          <div className="contact-panel">

            <div className="contact-heading">
              <span className="section-label">05 / CONTACT</span>

              <h2>
                Let's connect and
                <span> create something great.</span>
              </h2>

              <p>
                Interested in technology, collaboration, research
                or new opportunities? Feel free to reach out.
              </p>

              <a
                href="mailto:divyanshik152@gmail.com"
                className="primary-button"
              >
                Send me an email <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="contact-links">

              <a
                href="mailto:divyanshik152@gmail.com"
                className="contact-item"
              >
                <Mail size={21} />

                <div>
                  <span>EMAIL</span>
                  <strong>divyanshik152@gmail.com</strong>
                </div>

                <ArrowUpRight size={17} />
              </a>

              <a
                href="https://github.com/Divyanshi-kumari"
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <FaGithub size={21} />

                <div>
                  <span>GITHUB</span>
                  <strong>Divyanshi-kumari</strong>
                </div>

                <ArrowUpRight size={17} />
              </a>

              <a
                href="https://www.linkedin.com/in/divyanshi-kumari-410004368/"
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <FaLinkedin size={21} />

                <div>
                  <span>LINKEDIN</span>
                  <strong>Divyanshi Kumari</strong>
                </div>

                <ArrowUpRight size={17} />
              </a>

            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer">

        <a href="#home" className="logo">
          DK<span>.</span>
        </a>

        <p>
          © {new Date().getFullYear()} Divyanshi Kumari.
          Designed with purpose.
        </p>

        <a href="#home" className="back-to-top">
          Back to top ↑
        </a>

      </footer>

    </div>
  );
}

export default App;
