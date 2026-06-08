import React, { useState, useEffect, useRef } from 'react';
import {
  Terminal as TerminalIcon,
  Cpu,
  Shield,
  Code,
  Database,
  BookOpen,
  Award,
  Mail,
  Linkedin,
  Github,
  Phone,
  MapPin,
  Menu,
  X,
  ExternalLink,
  Briefcase,
  Calendar,
  ChevronRight,
  CheckCircle2,
  Download,
  User,
  HeartHandshake
} from 'lucide-react';

import Chatbot from './Chatbot';

// Static assets (Vite will bundle and resolve these paths)
import profilePic from '../images/DJ_.jpeg';
import identityPic from '../images/Akademi.jfif';
import cvPdf from '../images/Jhonsley Desulma_cv.pdf';
import cyberCertPdf from '../images/Cybersecurity_cert.pdf';
import robotCertJfif from '../images/Robotique_cert.jfif';
import robot1 from '../images/Robot_1.jpeg';
import robot2 from '../images/robot_2.jpeg';
import robot3 from '../images/transigo.png';
import kidstechImg from '../images/eduM.png';
import elsImg from '../images/ELS.png';
import smartImg from '../images/smart.png';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Terminal animation state
  const [terminalLines, setTerminalLines] = useState([]);
  const [currentCmdIndex, setCurrentCmdIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  // Form submission state
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState(null); // 'success' or 'error'

  const terminalCommands = [
    { cmd: 'jhonsley --info', response: ['Name: DESULMA Jhonsley', 'Role: Software Engineer & Tech Entrepreneur', 'Focus: AI, Robotics, CyberSecurity'] },
    { cmd: 'robotics --status', response: ['Connecting to Arduino Robot Car...', 'Status: Connected', 'Sensors: Calibrated & Active', 'Mode: Autonomous Navigation'] },
    { cmd: 'cybersecurity --audit', response: ['Running network vulnerability audit...', 'Audit level: Ethical Assessment', 'Result: 0 Vulnerabilities Detected', 'Status: Secure'] }
  ];

  // Handle scroll to add background to Navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Track active section for Navbar links
      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'education', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Terminal Typing Animation logic
  useEffect(() => {
    let timer;
    const currentCommandObj = terminalCommands[currentCmdIndex];
    const fullCmdText = currentCommandObj.cmd;

    if (isTyping) {
      if (currentText.length < fullCmdText.length) {
        // Type next character
        timer = setTimeout(() => {
          setCurrentText(prev => prev + fullCmdText.charAt(prev.length));
        }, 80);
      } else {
        // Done typing command, display response after a brief pause
        setIsTyping(false);
        timer = setTimeout(() => {
          setTerminalLines(prev => [
            ...prev,
            { type: 'cmd', text: fullCmdText },
            ...currentCommandObj.response.map(r => ({ type: 'resp', text: r }))
          ]);
          setCurrentText('');

          // Wait and move to next command or reset if at the end
          setTimeout(() => {
            if (terminalLines.length > 15) {
              setTerminalLines([]); // Clear terminal if too long
            }
            setCurrentCmdIndex((prev) => (prev + 1) % terminalCommands.length);
            setIsTyping(true);
          }, 2500);
        }, 400);
      }
    }

    return () => clearTimeout(timer);
  }, [currentText, isTyping, currentCmdIndex, terminalLines]);

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      // Offset for sticky navbar
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setFormStatus({ type: 'error', message: 'Veuillez remplir tous les champs obligatoires.' });
      return;
    }
    // Simulate API request
    setFormStatus({ type: 'success', message: 'Message envoyé avec succès ! Merci de me contacter.' });
    setFormState({ name: '', email: '', subject: '', message: '' });

    // Clear status after 5s
    setTimeout(() => {
      setFormStatus(null);
    }, 5000);
  };

  const skillsData = [
    {
      category: "Software Development",
      icon: <Code size={20} className="skill-icon" />,
      items: ["Web Development", "React.js", "Node.js", "Python", "JavaScript", "Software Engineering", "C/C++"]
    },
    {
      category: "AI & Innovation",
      icon: <Cpu size={20} className="skill-icon" />,
      items: ["Artificial Intelligence", "Robotics Construction", "Embedded Systems", "Automation", "Problem Solving", "Digital Innovation"]
    },
    {
      category: "Databases & Cybersecurity",
      icon: <Shield size={20} className="skill-icon" />,
      items: ["Cybersecurity & Ethical Hacking", "SQL & Relational Databases", "PostgreSQL", "SQLite", "Network Administration", "Vulnerability Assessment"]
    },
    {
      category: "Entrepreneurship & Impact",
      icon: <HeartHandshake size={20} className="skill-icon" />,
      items: ["Tech for Social Impact", "Technology Entrepreneurship", "Team Leadership", "UI/UX & Digital Branding", "Community Technology Training"]
    },
    {
      category: "Software Development Tools & Practices",
      icon: <Code size={20} className="skill-icon" />,
      items: ["Git & Version Control", "Testing & QA", "Code Review", "Design Patterns", "Agile Methodology", "API Development"]
    }
  ];

  const projectsData = [
    {
      title: "Autonomous Robotics Car",
      subtitle: "Embedded Systems & Automation",
      description: "Conception et programmation d'un système robotique autonome basé sur Arduino. Intégration de capteurs à ultrasons pour l'évitement d'obstacles, de servomoteurs et de contrôleurs de moteurs, avec codage de logique de navigation en C++.",
      image: robot1,
      tags: ["Arduino", "C++", "Robotics", "Hardware integration"],
      link: robotCertJfif
    },
    {
      title: "Smart Task Manager",
      subtitle: "Productivity Application",
      description: "Application de gestion de tâches backend intelligente développée en Python. Permet de prioriser les tâches dynamiquement, de planifier des rappels et de persister les données de productivité via une base SQLite.",
      image: smartImg,
      tags: ["Python", "SQLite", "Git", "Productivity Tech"],
      link: "https://github.com/hack509/smart_tasks"
    },
    {
      title: "Cybersecurity Capstone Project",
      subtitle: "Acme Company Risk Analysis",
      description: "Évaluation complète de la vulnérabilité d'un réseau d'entreprise factice. Analyse des vecteurs d'attaque, rapports de risques d'intrusion, audit de ports, et élaboration de recommandations de remédiation détaillées.",
      image: identityPic,
      tags: ["Cybersecurity", "Risk Assessment", "Ethical Hacking", "Audit"],
      link: cyberCertPdf
    },
    {
      title: "Ethical Lab Service",
      subtitle: "Website & Digital Branding",
      description: "Développement du site Web vitrine officiel et de l'identité de marque pour Ethical Lab Service. Optimisation du référencement (SEO), de l'accessibilité numérique et création de stratégies de communication digitale.",
      image: elsImg,
      tags: ["React", "CSS Grid", "SEO", "Branding"],
      link: "https://ethiqueservice.netlify.app/"
    },
    {
      title: "EduManager Pro",
      subtitle: "Education Management Platform",
      description: "Plateforme web complète de gestion scolaire permettant aux établissements d'enseignement de gérer les inscriptions, les notes, les présences et les communications entre enseignants, élèves et parents via un dashboard intuitif.",
      image: kidstechImg,
      tags: ["React", "Node.js", "PostgreSQL", "REST API", "Ed-Tech"],
      link: "https://github.com/hack509"
    },
    {
      title: "TransiGo",
      subtitle: "Urban Mobility Application",
      description: "Application web et mobile de mobilité urbaine conçue pour faciliter le transport et la navigation en ville. Intègre un système de géolocalisation en temps réel, une planification d'itinéraires intelligente et une interface utilisateur épurée.",
      image: robot3,
      tags: ["React Native", "Maps API", "Node.js", "Mobile Dev", "UX/UI"],
      link: "https://github.com/hack509"
    }
  ];

  const experienceData = [
    {
      role: "Founder & Lead Developer",
      company: "Ethique Lab Service",
      companyUrl: "https://ethiqueservice.netlify.app/",
      date: "Avril 2026 – Présent",
      points: [
        "Direction de la stratégie de produit numérique et du développement de logiciels.",
        "Développement de sites web, de produits SaaS et d'applications Web sur mesure.",
        "Intégration de solutions commerciales basées sur l'intelligence artificielle.",
        "Conception de bases de données relationnelles SQL hautement sécurisées.",
        "Implémentation de protocoles de cybersécurité pour les applications web."
      ],
      type: "Pro"
    },
    {
      role: "Développeur Web",
      company: "Ciento-Immobilier",
      companyUrl: "https://cientoimmobilier.com",
      date: "1 mois",
      points: [
        "Développement et intégration de nouvelles fonctionnalités sur la plateforme immobilière cientoimmobilier.com.",
        "Conception de composants React réactifs pour les fiches de propriétés et les formulaires de contact.",
        "Optimisation des performances de chargement et amélioration de l'accessibilité mobile du site.",
        "Collaboration étroite avec l'équipe pour assurer l'alignement du design avec l'identité visuelle de la marque."
      ],
      type: "Pro"
    },
    {
      role: "Freelance Web Developer",
      company: "Self-Employed (Remote)",
      date: "Avril 2026 – Présent",
      points: [
        "Conception et développement de sites Web professionnels et plateformes numériques.",
        "Création de systèmes d'e-commerce réactifs et d'applications Web évolutives.",
        "Optimisation des performances web, du SEO, de l'accessibilité et de la sécurité des données.",
        "Gestion globale des projets, de la phase de cadrage jusqu'au déploiement de production."
      ],
      type: "Pro"
    },
    {
      role: "Technical Program Collaborator",
      company: "Coding Club Haïti",
      date: "Mars 2026 – Présent",
      points: [
        "Animation de formations techniques intensives en développement Web et programmation Python.",
        "Mentorat de projets d'apprentissage en IA, cybersécurité et génie logiciel pour les jeunes.",
        "Organisation de hackathons locaux, d'ateliers collaboratifs et de séminaires d'initiation au code."
      ],
      type: "Community"
    },
    {
      role: "Coordonnateur & Formateur",
      company: "Coding Club Gonaives",
      date: "Période de 3 mois",
      points: [
        "Coordination des activités du club de programmation local.",
        "Formateur principal en développement web pour un groupe de plus de 40 participants.",
        "Mise en place de programmes de mentorat en groupe pour encourager l'innovation locale."
      ],
      type: "Community"
    },
    {
      role: "Founder & CEO",
      company: "Kids Tech Summer",
      companyUrl: "https://kidstechsummer.lovable.app",
      date: "Saisonnier",
      points: [
        "Conception et gestion d'un camp d'été technologique pour initier les enfants à la robotique et à la programmation.",
        "Animation d'ateliers ludiques d'assemblage de robots de base et d'introduction aux concepts d'algorithmes."
      ],
      type: "Community"
    }
  ];

  return (
    <div className="portfolio-app">
      {/* Background glow effects */}
      <div className="bg-glow"></div>
      <div className="bg-glow-left"></div>

      {/* Navigation Header */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          <a href="#hero" onClick={(e) => handleLinkClick(e, 'hero')} className="logo">
            JHONSLEY<span>.DEV</span>
          </a>

          <ul className="nav-links">
            <li><a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}>À propos</a></li>
            <li><a href="#skills" onClick={(e) => handleLinkClick(e, 'skills')} className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`}>Compétences</a></li>
            <li><a href="#projects" onClick={(e) => handleLinkClick(e, 'projects')} className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}>Projets</a></li>
            <li><a href="#experience" onClick={(e) => handleLinkClick(e, 'experience')} className={`nav-link ${activeSection === 'experience' ? 'active' : ''}`}>Expérience</a></li>
            <li><a href="#education" onClick={(e) => handleLinkClick(e, 'education')} className={`nav-link ${activeSection === 'education' ? 'active' : ''}`}>Formation</a></li>
            <li><a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')} className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}>Contact</a></li>
          </ul>

          <button className="nav-toggle" onClick={() => setMobileMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Sidebar */}
      <div className={`menu-backdrop ${mobileMenuOpen ? 'open' : ''}`} onClick={() => setMobileMenuOpen(false)}></div>
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <button className="nav-toggle" style={{ position: 'absolute', top: '24px', right: '24px' }} onClick={() => setMobileMenuOpen(false)}>
          <X size={24} />
        </button>
        <ul className="mobile-nav-links">
          <li><a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className={`mobile-nav-link ${activeSection === 'about' ? 'active' : ''}`}>À propos</a></li>
          <li><a href="#skills" onClick={(e) => handleLinkClick(e, 'skills')} className={`mobile-nav-link ${activeSection === 'skills' ? 'active' : ''}`}>Compétences</a></li>
          <li><a href="#projects" onClick={(e) => handleLinkClick(e, 'projects')} className={`mobile-nav-link ${activeSection === 'projects' ? 'active' : ''}`}>Projets</a></li>
          <li><a href="#experience" onClick={(e) => handleLinkClick(e, 'experience')} className={`mobile-nav-link ${activeSection === 'experience' ? 'active' : ''}`}>Expérience</a></li>
          <li><a href="#education" onClick={(e) => handleLinkClick(e, 'education')} className={`mobile-nav-link ${activeSection === 'education' ? 'active' : ''}`}>Formation</a></li>
          <li><a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')} className={`mobile-nav-link ${activeSection === 'contact' ? 'active' : ''}`}>Contact</a></li>
        </ul>
      </div>

      {/* Hero Section */}
      <section id="hero" className="section hero-wrapper">
        <div className="container grid-2">
          <div className="hero-content">
            <div className="hero-subtitle">
              <span className="pulse-dot"></span>
              Disponible pour de nouveaux projets
            </div>
            <h1 className="hero-title">
              DESULMA Jhonsley
              <span>Software Engineer</span>
            </h1>
            <div className="hero-tags">
              <span className="tag-badge"><Cpu size={14} /> AI & Robotics</span>
              <span className="tag-badge"><Shield size={14} /> Cybersecurity</span>
              <span className="tag-badge"><Code size={14} /> Web Dev</span>
              <span className="tag-badge"><HeartHandshake size={14} /> Social Impact</span>
            </div>
            <p className="hero-description">
              Ingénieur passionné par le développement de solutions logicielles intelligentes, la construction robotique et la cybersécurité. Fondateur de <strong>Ethique Lab Service</strong>, j'allie technique, entrepreneuriat et technologie pour générer un impact social durable.
            </p>
            <div className="hero-buttons">
              <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')} className="btn btn-primary">
                Me Contacter <Mail size={16} />
              </a>
              <a href={cvPdf} download="CV_DESULMA_Jhonsley.pdf" className="btn btn-secondary">
                Télécharger mon CV <Download size={16} />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="terminal-container">
              <div className="terminal-header">
                <div className="terminal-dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <div className="terminal-title">bash - interactive_cv.sh</div>
                <TerminalIcon size={14} className="text-secondary" />
              </div>
              <div className="terminal-body">
                <div className="term-line">
                  <span className="term-response"># Initializing Jhonsley Terminal Shell v1.0.0</span>
                </div>
                {terminalLines.map((line, idx) => (
                  <div key={idx} className="term-line">
                    {line.type === 'cmd' ? (
                      <>
                        <span className="term-prompt">jhonsley@home:~$</span>
                        <span className="term-cmd">{line.text}</span>
                      </>
                    ) : (
                      <span className="term-response">{line.text}</span>
                    )}
                  </div>
                ))}
                <div className="term-line">
                  <span className="term-prompt">jhonsley@home:~$</span>
                  <span className="term-cmd">{currentText}</span>
                  <span className="term-cursor"></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="container">
          <h2 className="section-title">À Propos De Moi</h2>
          <div className="about-grid">
            <div className="about-text">
              <p>
                Professionnel de la technologie et entrepreneur déterminé, j'aime concevoir des architectures sécurisées et concevoir des systèmes innovants. Mon parcours d'<strong>autodidacte</strong> rigoureux combiné à des formations de pointe me permet de posséder une vision transversale de la tech, alliant flexibilité, rigueur et recherche continue de l'excellence.
              </p>
              <p>
                Actif dans la communauté tech en Haïti, je m'investis particulièrement dans la formation des jeunes (Coding Club Haïti, Kids Tech Summer) afin de démocratiser le code et la robotique comme vecteurs d'émancipation et d'inclusion numérique.
              </p>

              <div className="about-stats">
                <div className="stat-item">
                  <div className="stat-num">1-3</div>
                  <div className="stat-label">Années d'Expérience</div>
                </div>
                <div className="stat-item">
                  <div className="stat-num">10+</div>
                  <div className="stat-label">Projets Réalisés</div>
                </div>
              </div>
            </div>

            <div className="about-image-wrapper">
              <div className="about-image-frame"></div>
              <img src={profilePic} alt="DESULMA Jhonsley" className="about-img" onError={(e) => { e.target.src = identityPic }} />
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <div className="container">
          <h2 className="section-title">Compétences Clés</h2>
          <div className="skills-container grid-2">
            {skillsData.map((skillGroup, idx) => (
              <div key={idx} className="glass-card skills-category">
                <h3 className="skills-category-title">
                  {skillGroup.icon}
                  {skillGroup.category}
                </h3>
                <div className="skills-list">
                  {skillGroup.items.map((skill, sIdx) => (
                    <span key={sIdx} className="skill-card">
                      <CheckCircle2 size={14} className="text-primary-light" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <div className="container">
          <h2 className="section-title">Projets Récents</h2>
          <div className="projects-grid">
            {projectsData.map((project, idx) => (
              <div key={idx} className="glass-card project-card">
                <div className="project-img-container">
                  <img src={project.image} alt={project.title} className="project-img" onError={(e) => { e.target.src = robot3 }} />
                  <div className="project-overlay">
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-icon-btn" title="Voir les détails / code">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
                <div className="project-content">
                  <div className="project-header">
                    <h3 className="project-title">{project.title}</h3>
                    <p style={{ color: 'var(--primary-light)', fontSize: '0.85rem', fontWeight: '600', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                      {project.subtitle}
                    </p>
                    <p className="project-desc">{project.description}</p>
                  </div>
                  <div className="project-tags">
                    {project.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="project-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section">
        <div className="container">
          <h2 className="section-title">Expérience Professionnelle</h2>
          <div className="experience-timeline">
            {experienceData.map((exp, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-dot">
                  <div className="timeline-dot-inner"></div>
                </div>
                <div className="timeline-content">
                  <div className="timeline-header">
                    <div>
                      <h3 className="timeline-role">{exp.role}</h3>
                      <div className="timeline-company">
                        {exp.companyUrl ? (
                          <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer"
                            style={{ color: 'var(--primary-light)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                            {exp.company}
                            <ExternalLink size={12} />
                          </a>
                        ) : exp.company}
                      </div>
                    </div>
                    <span className="timeline-date">{exp.date}</span>
                  </div>
                  <div className="timeline-body">
                    <ul>
                      {exp.points.map((pt, pIdx) => (
                        <li key={pIdx}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certifications Section */}
      <section id="education" className="section">
        <div className="container">
          <h2 className="section-title">Formation & Certifications</h2>
          <div className="edu-grid">
            <div className="edu-card-group">
              <h3 className="edu-title-group">
                <BookOpen size={24} className="text-primary-light" />
                Éducation
              </h3>
              <div className="edu-item">
                <div className="edu-item-header">
                  <h4 className="edu-degree">Legal Sciences Student</h4>
                  <span className="edu-year">En Cours</span>
                </div>
                <p className="edu-school">Université d'État d'Haïti</p>
                <p className="edu-desc" style={{ marginTop: '0.5rem' }}>
                  Étude du droit, de la législation et des structures administratives. Cette formation complète mon profil technique avec des capacités d'analyse de régulation et d'éthique de la tech.
                </p>
              </div>
              <div className="edu-item">
                <div className="edu-item-header">
                  <h4 className="edu-degree">Apprentissage Autodidacte</h4>
                  <span className="edu-year">Continu</span>
                </div>
                <p className="edu-school">Autodidacte Passionné</p>
                <p className="edu-desc" style={{ marginTop: '0.5rem' }}>
                  Validation de cours en ligne, de projets GitHub et de labs pratiques. Passion pour la recherche personnelle et le prototypage de solutions cyber et robotiques.
                </p>
              </div>
            </div>

            <div className="edu-card-group">
              <h3 className="edu-title-group">
                <Award size={24} className="text-primary-light" />
                Certifications
              </h3>
              <div className="cert-grid">
                <div className="cert-card">
                  <div className="cert-icon"><Shield size={20} /></div>
                  <div className="cert-info">
                    <span className="cert-name">Cybersecurity Specialist</span>
                    <span className="cert-issuer">UniQ / Akademi</span>
                  </div>
                </div>
                <div className="cert-card">
                  <div className="cert-icon"><Code size={20} /></div>
                  <div className="cert-info">
                    <span className="cert-name">Responsive Web Design</span>
                    <span className="cert-issuer">FreecodeCamp </span>
                  </div>
                </div>
                <div className="cert-card">
                  <div className="cert-icon"><Cpu size={20} /></div>
                  <div className="cert-info">
                    <span className="cert-name">Python Programming</span>
                    <span className="cert-issuer">Le Wagon & SoloLearn</span>
                  </div>
                </div>
                <div className="cert-card">
                  <div className="cert-icon"><Code size={20} /></div>
                  <div className="cert-info">
                    <span className="cert-name">Web Development</span>
                    <span className="cert-issuer">CodePath & SoloLearn</span>
                  </div>
                </div>
                <div className="cert-card">
                  <div className="cert-icon"><Cpu size={20} /></div>
                  <div className="cert-info">
                    <span className="cert-name">Robotique Pratique</span>
                    <span className="cert-issuer">Hector Fondation</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <div className="container">
          <h2 className="section-title">Travaillons Ensemble</h2>
          <div className="contact-grid">
            <div className="contact-info-panel">
              <p className="contact-intro">
                Vous avez un projet innovant en tête, besoin d'une expertise en développement Web, cybersécurité ou intégration d'IA ? N'hésitez pas à m'écrire. Je suis toujours ouvert aux collaborations passionnantes.
              </p>

              <div className="contact-details">
                <div className="contact-detail-item">
                  <div className="contact-detail-icon"><Mail size={20} /></div>
                  <div className="contact-detail-text">
                    <span className="contact-label">Email</span>
                    <a href="mailto:desulmajohnsley@gmail.com" className="contact-value">desulmajohnsley@gmail.com</a>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <div className="contact-detail-icon"><Phone size={20} /></div>
                  <div className="contact-detail-text">
                    <span className="contact-label">Téléphone</span>
                    <a href="tel:+50941444671" className="contact-value">+(509) 4144 4671</a>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <div className="contact-detail-icon"><MapPin size={20} /></div>
                  <div className="contact-detail-text">
                    <span className="contact-label">Adresse</span>
                    <span className="contact-value">Delmas 75, Zone Siloé, Haïti</span>
                  </div>
                </div>
              </div>

              <div className="social-links">
                <a href="https://github.com/hack509" target="_blank" rel="noopener noreferrer" className="social-icon-btn" title="GitHub">
                  <Github size={20} />
                </a>
                <a href="https://www.linkedin.com/in/jhonsley-desulma-678359367" target="_blank" rel="noopener noreferrer" className="social-icon-btn" title="LinkedIn">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>

            <div className="glass-card">
              <form onSubmit={handleFormSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Nom Complet *</label>
                  <input
                    type="text"
                    id="name"
                    className="form-input"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Professionnel *</label>
                  <input
                    type="email"
                    id="email"
                    className="form-input"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="subject" className="form-label">Sujet</label>
                  <input
                    type="text"
                    id="subject"
                    className="form-input"
                    value={formState.subject}
                    onChange={(e) => setFormState(prev => ({ ...prev, subject: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message" className="form-label">Votre Message *</label>
                  <textarea
                    id="message"
                    className="form-textarea"
                    required
                    value={formState.message}
                    onChange={(e) => setFormState(prev => ({ ...prev, message: e.target.value }))}
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Envoyer le Message
                </button>

                {formStatus && (
                  <div className={`form-status ${formStatus.type}`}>
                    {formStatus.message}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-logo">
            JHONSLEY<span>.DEV</span>
          </div>
          <ul className="footer-links">
            <li><a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="footer-link">À propos</a></li>
            <li><a href="#skills" onClick={(e) => handleLinkClick(e, 'skills')} className="footer-link">Compétences</a></li>
            <li><a href="#projects" onClick={(e) => handleLinkClick(e, 'projects')} className="footer-link">Projets</a></li>
            <li><a href="#experience" onClick={(e) => handleLinkClick(e, 'experience')} className="footer-link">Expérience</a></li>
          </ul>
          <div className="footer-copy">
            &copy; {new Date().getFullYear()} DESULMA Jhonsley. Tous droits réservés.
          </div>
        </div>
      </footer>

      {/* Chatbot Assistant */}
      <Chatbot />
    </div>
  );
}

export default App;
