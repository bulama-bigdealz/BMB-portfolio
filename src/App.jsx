import { useEffect, useMemo, useState } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  Camera,
  CheckCircle2,
  Code2,
  Database,
  Download,
  ExternalLink,
  Globe2,
  Layers3,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Send,
  Sparkles,
  Sun,
  TrendingUp,
  Video,
  X,
  Zap,
} from 'lucide-react'
import './index.css'

const navItems = ['About', 'Skills', 'Projects', 'Experience', 'Services', 'Contact']
const roles = ['Full-Stack Developer', 'AI Trainer', 'Content Strategist', 'Video Editor', 'Tech Enthusiast']

const stats = [
  ['Years of Experience', 4],
  ['Projects Completed', 18],
  ['Technologies Used', 25],
  ['Creative Campaigns Managed', 32],
]

const skillGroups = [
  {
    title: 'Frontend Development',
    icon: Code2,
    skills: [['HTML5', 96], ['CSS3', 94], ['JavaScript', 90], ['React', 88], ['Tailwind CSS', 92]],
  },
  {
    title: 'Backend Development',
    icon: Layers3,
    skills: [['Node.js', 84], ['Django', 78], ['Express.js', 82], ['REST APIs', 88]],
  },
  {
    title: 'Database & Tools',
    icon: Database,
    skills: [['SQL', 82], ['Supabase', 85], ['Git', 90], ['GitHub', 91]],
  },
  {
    title: 'AI & Technical Skills',
    icon: BrainCircuit,
    skills: [['AI Prompt Evaluation', 94], ['Data Annotation', 91], ['Technical Documentation', 86], ['Debugging', 88], ['Problem Solving', 93]],
  },
  {
    title: 'Digital Marketing',
    icon: TrendingUp,
    skills: [['Meta Ads Manager', 85], ['TikTok Ads', 80], ['Instagram Analytics', 86], ['Content Strategy', 90]],
  },
  {
    title: 'Creative Tools',
    icon: Video,
    skills: [['Adobe Premiere Pro', 88], ['CapCut', 93], ['Canva', 90], ['CorelDRAW', 76]],
  },
  {
    title: 'Soft Skills',
    icon: MessageCircle,
    skills: [['Leadership', 88], ['Team Collaboration', 93], ['Technical Communication', 89], ['Creativity', 94], ['Project Coordination', 86]],
  },
]

const projects = [
  {
    category: 'Engineering',
    title: 'Web-Based Event Ticketing Platform',
    summary: 'A real-time ticketing product for organizers, guests, and protocol teams.',
    features: ['Real-time seat reservation', 'QR code verification', 'Dynamic ticket pricing', 'Organizer dashboard', 'Protocol staff ticket scanning'],
    stack: ['React', 'Node.js', 'Socket.IO', 'Supabase', 'Paystack'],
  },
  {
    category: 'AI Systems',
    title: 'Offline Smart Notes Recorder',
    summary: 'An offline-first speech workflow that turns lectures and meetings into structured notes.',
    features: ['Offline speech-to-text transcription', 'Vosk ASR integration', 'Audio recording', 'Note export system', 'NLP keyword extraction'],
    stack: ['Python', 'Flask', 'SQLite', 'JavaScript'],
  },
  {
    category: 'Creative Growth',
    title: 'Social Media Campaign Management',
    summary: 'Integrated media campaigns designed to grow visibility, engagement, and brand trust.',
    features: ['Meta Ads campaigns', 'Content strategy', 'Engagement analytics', 'Brand growth campaigns'],
    stack: ['Meta Ads', 'TikTok Ads', 'Analytics', 'Canva'],
  },
]

const experiences = [
  {
    role: 'AI Trainer',
    place: 'Outlier AI',
    dates: '2024 - Present',
    wins: ['Evaluates prompt quality, model reasoning, and response reliability.', 'Creates technical feedback that improves AI behavior and user outcomes.'],
  },
  {
    role: 'Content Creator & Social Media Manager',
    place: 'RNR Klothings',
    dates: '2023 - Present',
    wins: ['Builds content calendars, edits high-converting videos, and manages brand campaigns.', 'Tracks audience insights to improve engagement and campaign direction.'],
  },
  {
    role: 'Social Media Manager',
    place: 'Mewar International University',
    dates: '2022 - 2024',
    wins: ['Managed digital storytelling for campus events and institutional announcements.', 'Supported community engagement through consistent visual and written content.'],
  },
  {
    role: 'Videographer & Editor',
    place: 'Abuja PR Network',
    dates: '2021 - 2023',
    wins: ['Produced event coverage, short-form edits, and branded video assets.', 'Collaborated with creative teams to deliver polished campaign media.'],
  },
]

const services = [
  [Globe2, 'Web Development', 'Responsive web apps, dashboards, landing experiences, and full-stack product builds.'],
  [Bot, 'AI Training & Prompt Evaluation', 'Prompt quality review, model output evaluation, data annotation, and technical feedback.'],
  [TrendingUp, 'Social Media Management', 'Content calendars, campaign execution, analytics reporting, and community growth.'],
  [Camera, 'Video Editing', 'Short-form video, event recaps, brand reels, captions, and polished motion edits.'],
  [Sparkles, 'Content Strategy', 'Narrative planning for digital campaigns that connect brand voice with audience behavior.'],
  [BriefcaseBusiness, 'Digital Branding', 'Identity direction, creative assets, and conversion-minded online presence design.'],
]

const testimonials = [
  ['Mela connects technical thinking with creative execution in a way that makes projects feel clear and exciting.', 'Amara J.', 'Startup Founder'],
  ['His AI evaluation work is precise, thoughtful, and consistently useful for improving product quality.', 'David K.', 'AI Project Lead'],
  ['Bulama understands content, audience behavior, and brand detail. He brings calm structure to fast campaigns.', 'Ruth A.', 'Creative Collaborator'],
]

function useTyping(words) {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[wordIndex]
    const doneTyping = !deleting && text === word
    const doneDeleting = deleting && text === ''
    const timeout = setTimeout(() => {
      if (doneTyping) setDeleting(true)
      else if (doneDeleting) {
        setDeleting(false)
        setWordIndex((index) => (index + 1) % words.length)
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)))
      }
    }, doneTyping ? 1200 : deleting ? 42 : 82)
    return () => clearTimeout(timeout)
  }, [deleting, text, wordIndex, words])

  return text
}

function App() {
  const [theme, setTheme] = useState('dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All')
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const typed = useTyping(roles)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const heroX = useTransform(mouseX, [0, 1], [-18, 18])
  const heroY = useTransform(mouseY, [0, 1], [-12, 12])

  const filters = useMemo(() => ['All', ...new Set(projects.map((project) => project.category))], [])
  const filteredProjects = activeFilter === 'All' ? projects : projects.filter((project) => project.category === activeFilter)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    const id = setInterval(() => {
      setActiveTestimonial((index) => (index + 1) % testimonials.length)
    }, 4200)
    return () => clearInterval(id)
  }, [])

  function handleMouseMove(event) {
    mouseX.set(event.clientX / window.innerWidth)
    mouseY.set(event.clientY / window.innerHeight)
  }

  return (
    <main className="site-shell" onMouseMove={handleMouseMove}>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <div className="interactive-cursor" />
      <Splash />
      <Nav theme={theme} setTheme={setTheme} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Hero typed={typed} heroX={heroX} heroY={heroY} />
      <About />
      <Skills />
      <Projects filters={filters} activeFilter={activeFilter} setActiveFilter={setActiveFilter} projects={filteredProjects} />
      <Experience />
      <Services />
      <Testimonials active={activeTestimonial} setActive={setActiveTestimonial} />
      <GithubPanel />
      <Contact />
      <Footer />
    </main>
  )
}

function Splash() {
  return (
    <motion.div className="splash" initial={{ opacity: 1 }} animate={{ opacity: 0, pointerEvents: 'none' }} transition={{ delay: 1.1, duration: 0.7 }}>
      <motion.div className="splash-mark" initial={{ scale: 0.82, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }}>
        MB
      </motion.div>
      <span>Loading intelligent experiences</span>
    </motion.div>
  )
}

function Nav({ theme, setTheme, menuOpen, setMenuOpen }) {
  return (
    <header className="nav-wrap">
      <a className="brand" href="#home" aria-label="Mela Benjamin Bulama home">
        <span>MB</span>
        <strong>Bulama</strong>
      </a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {navItems.map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
            {item}
          </a>
        ))}
      </nav>
      <div className="nav-actions">
        <button className="icon-btn" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle color theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="icon-btn mobile-menu" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  )
}

function Hero({ typed, heroX, heroY }) {
  return (
    <section id="home" className="hero-section section-pad">
      <BackgroundGrid />
      <div className="hero-content">
        <motion.div className="hero-copy" initial="hidden" animate="show" variants={stagger}>
          <motion.span className="eyebrow" variants={fadeUp}><Zap size={16} /> Available for high-impact digital work</motion.span>
          <motion.h1 variants={fadeUp}>Software Engineer | AI Trainer | Digital Creative</motion.h1>
          <motion.p className="hero-subtitle" variants={fadeUp}>Building intelligent digital experiences through code, creativity, and innovation.</motion.p>
          <motion.div className="typing-line" variants={fadeUp}>
            <span>{typed}</span>
            <i />
          </motion.div>
          <motion.div className="hero-actions" variants={fadeUp}>
            <a className="btn primary" href="#projects">View Projects <ArrowRight size={18} /></a>
            <a className="btn secondary" href="/Mela-Benjamin-Bulama-CV.txt" download>Download CV <Download size={18} /></a>
            <a className="btn ghost" href="#contact">Hire Me <Send size={18} /></a>
          </motion.div>
        </motion.div>
        <motion.div className="hero-visual" style={{ x: heroX, y: heroY }} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
          <div className="profile-orbit">
            {['React', 'AI', 'API', 'UX'].map((item, index) => <span key={item} style={{ '--i': index }}>{item}</span>)}
            <div className="profile-card">
              <div className="portrait">
                <strong>MB</strong>
                <small>Mela Benjamin Bulama</small>
              </div>
              <div className="mini-console">
                <p><CheckCircle2 size={14} /> build.status: premium</p>
                <p><CheckCircle2 size={14} /> ai.training: active</p>
                <p><CheckCircle2 size={14} /> creative.mode: on</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function About() {
  return (
    <Section id="about" kicker="About Bulama" title="A software engineering graduate shaping useful, memorable digital products.">
      <div className="about-grid">
        <div className="glass-panel about-text">
          <p>Mela Benjamin Bulama is a Software Engineering graduate from Mewar International University with a practical obsession for solving real-world problems through technology. His work blends software development, AI training, digital marketing, and media production into one adaptable creative engineering practice.</p>
          <p>He is especially interested in AI, web development, digital innovation, and storytelling, with strong teamwork and communication abilities that make him valuable in both technical and creative environments.</p>
        </div>
        <div className="stats-grid">
          {stats.map(([label, value], index) => <CounterCard key={label} label={label} value={value} index={index} />)}
        </div>
      </div>
    </Section>
  )
}

function CounterCard({ label, value, index }) {
  return (
    <motion.div className="stat-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
      <motion.strong initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>{value}+</motion.strong>
      <span>{label}</span>
    </motion.div>
  )
}

function Skills() {
  return (
    <Section id="skills" kicker="Capability Stack" title="Technical, AI, marketing, creative, and leadership skills in one operating system.">
      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = group.icon
          return (
            <motion.article className="skill-card" key={group.title} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ delay: index * 0.04 }}>
              <header><Icon size={22} /><h3>{group.title}</h3></header>
              {group.skills.map(([skill, level]) => (
                <div className="skill-meter" key={skill}>
                  <div><span>{skill}</span><b>{level}%</b></div>
                  <span className="track"><motion.i initial={{ width: 0 }} whileInView={{ width: `${level}%` }} viewport={{ once: true }} transition={{ duration: 0.9, ease: 'easeOut' }} /></span>
                </div>
              ))}
            </motion.article>
          )
        })}
      </div>
    </Section>
  )
}

function Projects({ filters, activeFilter, setActiveFilter, projects }) {
  return (
    <Section id="projects" kicker="Project Lab" title="Selected work across full-stack products, AI workflows, and growth campaigns.">
      <div className="filter-bar">
        {filters.map((filter) => <button className={activeFilter === filter ? 'active' : ''} key={filter} onClick={() => setActiveFilter(filter)} type="button">{filter}</button>)}
      </div>
      <div className="project-grid">
        {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
      </div>
    </Section>
  )
}

function ProjectCard({ project }) {
  return (
    <motion.article className="project-card" layout initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <div className="mockup">
        <div className="mockup-top"><span /><span /><span /></div>
        <div className="mockup-screen">
          <b>{project.category}</b>
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className="project-body">
        <span className="project-category">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <ul>{project.features.map((feature) => <li key={feature}><CheckCircle2 size={15} /> {feature}</li>)}</ul>
        <div className="tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <div className="project-actions">
          <a href="#contact">Live Preview <ExternalLink size={16} /></a>
          <a href="#contact">GitHub <Code2 size={16} /></a>
        </div>
      </div>
    </motion.article>
  )
}

function Experience() {
  return (
    <Section id="experience" kicker="Experience" title="A timeline of technical evaluation, creative leadership, and digital storytelling.">
      <div className="timeline">
        {experiences.map((item, index) => (
          <motion.article className="timeline-item" key={item.role + item.place} initial={{ opacity: 0, x: index % 2 ? 30 : -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span>{item.dates}</span>
            <h3>{item.role}</h3>
            <b>{item.place}</b>
            <ul>{item.wins.map((win) => <li key={win}>{win}</li>)}</ul>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}

function Services() {
  return (
    <Section id="services" kicker="Services" title="Services for teams that need engineering clarity and creative momentum.">
      <div className="service-grid">
        {services.map(([Icon, title, description]) => (
          <motion.article className="service-card" key={title} whileHover={{ y: -8 }} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Icon size={26} />
            <h3>{title}</h3>
            <p>{description}</p>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}

function Testimonials({ active, setActive }) {
  const [quote, name, role] = testimonials[active]
  return (
    <Section id="testimonials" kicker="Collaborator Notes" title="Calm execution, sharp thinking, and strong creative taste.">
      <div className="testimonial-slider">
        <motion.div className="testimonial-card" key={quote} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <p>"{quote}"</p>
          <strong>{name}</strong>
          <span>{role}</span>
        </motion.div>
        <div className="slider-dots">
          {testimonials.map((item, index) => <button className={active === index ? 'active' : ''} key={item[1]} onClick={() => setActive(index)} aria-label={`Show testimonial ${index + 1}`} />)}
        </div>
      </div>
    </Section>
  )
}

function GithubPanel() {
  return (
    <section className="github-panel section-pad">
      <div className="section-heading compact">
        <span className="eyebrow"><Code2 size={16} /> GitHub Activity</span>
        <h2>Consistent building habits, clean commits, and practical problem solving.</h2>
      </div>
      <div className="contribution-grid" aria-label="Decorative GitHub contribution graph">
        {Array.from({ length: 84 }).map((_, index) => <span key={index} className={`level-${(index * 7 + index) % 5}`} />)}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <Section id="contact" kicker="Contact" title="Have a product, campaign, AI workflow, or digital idea to build?">
      <div className="contact-grid">
        <form className="contact-form">
          <input aria-label="Name" placeholder="Your name" />
          <input aria-label="Email" placeholder="Email address" type="email" />
          <textarea aria-label="Message" placeholder="Tell me about the opportunity" rows="5" />
          <button className="btn primary" type="button">Send Message <Send size={18} /></button>
        </form>
        <div className="contact-card">
          <h3>Lets create something intelligent.</h3>
          <a href="mailto:bulama@example.com"><Mail size={18} /> bulama@example.com</a>
          <a href="tel:+2348000000000"><MessageCircle size={18} /> +234 800 000 0000</a>
          <span><MapPin size={18} /> Abuja, Nigeria</span>
          <div className="map-glow"><MapPin size={40} /></div>
        </div>
      </div>
    </Section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="brand"><span>MB</span><strong>Bulama</strong></div>
      <div className="footer-links">
        {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}
      </div>
      <div className="socials">
        <a aria-label="GitHub" href="#home"><Code2 size={18} /></a>
        <a aria-label="Instagram" href="#home"><Camera size={18} /></a>
        <a aria-label="Email" href="mailto:bulama@example.com"><Mail size={18} /></a>
      </div>
      <p>Copyright 2026 Mela Benjamin Bulama. All rights reserved.</p>
      <a className="back-top" href="#home">Back to top <ArrowRight size={15} /></a>
    </footer>
  )
}

function Section({ id, kicker, title, children }) {
  return (
    <section id={id} className="section-pad">
      <motion.div className="section-heading" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <span className="eyebrow"><Sparkles size={16} /> {kicker}</span>
        <h2>{title}</h2>
      </motion.div>
      {children}
    </section>
  )
}

function BackgroundGrid() {
  return (
    <div className="background-grid" aria-hidden="true">
      {Array.from({ length: 24 }).map((_, index) => <span key={index} />)}
    </div>
  )
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11 } },
}

export default App
