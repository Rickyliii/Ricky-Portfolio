import { useEffect, useState } from 'react'
import Galaxy from './Galaxy'

const navigation = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about', active: true },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const skillTape = [
  'Financial Modeling',
  'Python',
  'Excel',
  'Power Query',
  'Power BI',
  'Tableau',
  'Investment Research',
  'Due Diligence',
  'Budgeting',
  'Reporting',
  'Capital Markets',
]

const profileMetrics = [
  { value: '450+', label: 'post-investment projects tracked' },
  { value: '10', label: 'workbooks synchronized and automated' },
  { value: 'RMB 30M+', label: 'projects supported by investment memos' },
  { value: '25,000+', label: 'participants analyzed across RBC events' },
]

const experience = [
  {
    role: 'Investment Banking Intern',
    company: 'GF Securities',
    period: 'Jun 2025 - Aug 2025',
    points: [
      'Supervised post-investment records for 450+ projects, tracking portfolio additions, exits, and missing identifiers.',
      'Automated updates across 10 Excel workbooks using Power Query and linked formulas to streamline masterlist synchronization.',
      'Supported on-site due diligence by collecting company materials and validating inventory, equipment, production lines, and operating status.',
    ],
  },
  {
    role: 'Investment Analyst',
    company: 'China Industrial Bank',
    period: 'Jun 2024 - Aug 2024',
    points: [
      'Reviewed 10+ energy-sector industry and company reports and summarized findings for investment research and internal presentations.',
      'Prepared 3 investment memoranda for debt consolidation, receivables securitization, and M&A financing projects totaling RMB 30M+.',
      'Worked with compliance and risk teams to review documentation against regulatory requirements and internal policy standards.',
    ],
  },
  {
    role: 'Communications Analyst',
    company: 'Royal Bank of Canada',
    period: 'Sep 2023 - Apr 2024',
    points: [
      'Analyzed data from 15 partnership events with 25,000+ participants using Excel, Power BI, and Tableau.',
      'Coordinated 10+ corporate events and maintained detailed participant data and documentation for internal reporting.',
      'Formalized reporting workflows to improve accuracy in expense tracking and event performance metrics.',
    ],
  },
  {
    role: 'Finance / Event Director',
    company: 'Association of Accountancy, UTSC',
    period: 'Mar 2023 - Apr 2025',
    points: [
      'Managed and reconciled budgets of $15,000+, ensuring expenses were recorded accurately and aligned with UTSC policies.',
      'Prepared monthly budget updates and financial statements for executive review.',
      'Improved fundraising planning and budget allocation across 10+ events by tracking costs and refining estimates from past results.',
    ],
  },
]

const projects = [
  {
    title: 'Algo Trading Evaluation',
    visual: 'algo',
    subtitle: 'Market-Making Strategy | Python',
    description:
      'Built a market-making strategy using bid-ask spread, market depth, and short-term price changes, with inventory limits and cancel-requote logic.',
    impact: 'Transforms live order book signals into disciplined quote logic and inventory control.',
    tags: ['Execution logic', 'Inventory control', 'Trading simulation'],
  },
  {
    title: 'TradeLens Dashboard',
    visual: 'dashboard',
    subtitle: 'AI-Powered Trading Dashboard | Python',
    description:
      'Created a live-market dashboard for stock monitoring, portfolio tracking, signal generation, and LLM-assisted market summaries.',
    impact: 'Combines market data, portfolio state, and AI summaries into one review surface.',
    tags: ['Live data', 'Portfolio review', 'LLM summaries'],
  },
  {
    title: 'Portfolio Oversight Automation',
    visual: 'portfolio',
    subtitle: 'GF Securities | Excel + Power Query',
    description:
      'Reduced manual reconciliation by connecting ten workbook systems into a more reliable portfolio monitoring flow.',
    impact: 'Turns fragmented workbook records into a cleaner post-investment monitoring system.',
    tags: ['Automation', 'Masterlist sync', 'Monitoring quality'],
  },
]

const strengths = [
  'Finance-first judgment shaped by investment, reporting, and operational work.',
  'Structured execution in detail-sensitive environments with high accountability.',
  'Strong systems thinking across Excel, Power Query, Python, and reporting tools.',
  'Clear communication that turns analysis into useful stakeholder output.',
]

const heroFocus = [
  { label: 'Research' },
  { label: 'Markets' },
  { label: 'Execution' },
]

const heroSignalCards = [
  { label: 'Data Layer', value: '450+', detail: 'projects tracked' },
  { label: 'Automation', value: '10x', detail: 'workflow sync' },
  { label: 'Capital Scope', value: '30M+', detail: 'RMB supported' },
]

const introSeenKey = 'ricky-li-intro-seen-v3'

const introScenes = [
  {
    mode: 'research',
    image: './intro-tablet-news.svg',
    kicker: '01 / Market Pulse',
    title: 'Read the tape.',
    body: 'S&P 500 pullback, Fed uncertainty, and Mag 7 rotation set the opening question.',
    beats: ['S&P 500 -1.4%', 'Mag 7 watch'],
  },
  {
    mode: 'system',
    image: './intro-options-board.svg',
    kicker: '02 / Analyst Model',
    title: 'Structure the decision.',
    body: 'Volatility, Greeks, payoff logic, and downside controls turn research into a trade plan.',
    beats: ['IV / Greeks', 'Risk frame'],
  },
  {
    mode: 'execution',
    image: './intro-trading-execution.svg',
    kicker: '03 / Execution',
    title: 'Execute with clarity.',
    body: 'Order reviewed, risk checked, result communicated. Analysis becomes action.',
    beats: ['Order sent', 'Result clear'],
  },
]

function SectionTitle({ kicker, title, body }) {
  return (
    <div className="section-title reveal-up">
      <p className="section-kicker">{kicker}</p>
      <h2>{title}</h2>
      {body ? <p className="section-body">{body}</p> : null}
    </div>
  )
}

function App() {
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return window.sessionStorage.getItem(introSeenKey) !== 'true'
    } catch {
      return true
    }
  })
  const [activeProjectIndex, setActiveProjectIndex] = useState(0)
  const activeProject = projects[activeProjectIndex]

  const closeIntro = () => {
    try {
      window.sessionStorage.setItem(introSeenKey, 'true')
    } catch {
      // sessionStorage can be unavailable in some local browser privacy modes.
    }

    setShowIntro(false)
  }

  const replayIntro = () => {
    setShowIntro(true)
  }

  useEffect(() => {
    const revealTargets = document.querySelectorAll('.reveal-up, .reveal-mask, .stagger-item')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' },
    )

    revealTargets.forEach((target) => observer.observe(target))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="page-shell">
      {showIntro ? <CinematicIntro scenes={introScenes} onComplete={closeIntro} /> : null}

      <div className="background-galaxy">
        <Galaxy
          mouseRepulsion={false}
          mouseInteraction
          density={1.9}
          glowIntensity={0.3}
          saturation={0}
          hueShift={140}
          twinkleIntensity={0.3}
          rotationSpeed={0.1}
          repulsionStrength={2}
          autoCenterRepulsion={0}
          starSpeed={0.5}
          speed={1}
        />
      </div>

      <header className="site-header" id="top">
        <div className="hero-cinema-bg" aria-hidden="true">
          <div className="cinema-wordmark">RICKY LI</div>
          <img src="./ricky-avatar.png" alt="" />
          <div className="cinema-vignette" />
          <div className="cinema-scanline" />
          <div className="market-hud hud-primary">
            <span>MARKET INTELLIGENCE</span>
            <strong>Signal - Model - Decision</strong>
          </div>
        </div>

        <nav className="topbar">
          <a className="brand" href="#top">
            Ricky LI
          </a>

          <div className="nav-links">
            {navigation.map((item) => (
              <a
                key={item.href}
                className={item.active ? 'nav-link active' : 'nav-link'}
                href={item.href}
              >
                {item.label}
              </a>
            ))}
          </div>

          <a className="theme-toggle" href="#contact" aria-label="Contact">
            +
          </a>
        </nav>

        <section className="hero-layout">
          <div className="hero-media">
            <div className="hero-image-card">
              <img src="./ricky-avatar.png" alt="Ricky Li portrait" />
              <div className="hero-video-frame" />
            </div>
            <a className="talk-badge" href="#contact" aria-label="Analyst profile contact">
              <span className="talk-badge-center">RL</span>
            </a>
          </div>

          <div className="hero-copy">
            <p className="hero-system-label">Ricky LI / Investment Intelligence System</p>
            <h1>
              <span>Investment Analyst</span>
              <br />
              & Financial Systems Builder
            </h1>
            <p className="hero-description">
              I turn market research, portfolio data, and financial workflows into
              fintech-style systems that make investment decisions faster, clearer,
              and more executable.
            </p>
            <div className="hero-actions">
              <button className="resume-button reel-button" type="button" onClick={replayIntro}>
                Watch Market Reel
              </button>
              <a className="resume-button secondary-reel-button" href="#projects">
                Explore Projects
              </a>
            </div>
            <div className="opening-film-line" aria-hidden="true">
              <span>Opening finance reel</span>
              <i />
            </div>
            <div className="hero-focus-grid">
              {heroFocus.map((item) => (
                <article key={item.label} className="hero-focus-card">
                  <span>{item.label}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="skill-strip" aria-label="Core skills">
          <div className="skill-track">
            {[...skillTape, ...skillTape].map((skill, index) => (
              <span key={`${skill}-${index}`} className="skill-pill">
                {skill}
              </span>
            ))}
          </div>
        </section>
      </header>

      <main className="main-content">
        <section className="about-section" id="about">
          <div className="about-copy">
            <SectionTitle
              kicker="About"
              title="A finance analyst focused on disciplined, decision-ready work."
              body="Management and Finance Specialist trained at the University of Toronto Scarborough, with experience across investment banking, investment analysis, reporting systems, and budget ownership. I care about work that combines structured thinking, operational precision, and clear communication."
            />
          </div>
        </section>

        <section className="metrics-section">
          <SectionTitle
            kicker="Profile Snapshot"
            title="Numbers that reflect scope and execution."
          />
          <div className="metrics-grid">
            {profileMetrics.map((metric) => (
              <article key={metric.label} className="metric-card stagger-item">
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="work-history" id="experience">
          <SectionTitle
            kicker="Work History"
            title="Experience shaped by markets, reporting, and disciplined financial execution."
            body="My internships and leadership roles have consistently sat close to analysis, systems, and high-trust operational work."
          />

          <div className="experience-grid">
            {experience.map((item) => (
              <article key={`${item.role}-${item.company}`} className="experience-card stagger-item">
                <div className="experience-head">
                  <div>
                    <h3>{item.role}</h3>
                    <p className="experience-company">{item.company}</p>
                  </div>
                  <p className="experience-period">{item.period}</p>
                </div>
                <ul className="experience-points">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-section" id="projects">
          <SectionTitle
            kicker="Selected Projects"
            title="A clickable project system for market logic, dashboards, and portfolio automation."
          />

          <div className="project-showcase stagger-item">
            <div className="project-selector" aria-label="Project selector">
              {projects.map((project, index) => (
                <button
                  key={project.title}
                  className={activeProjectIndex === index ? 'project-select-card is-active' : 'project-select-card'}
                  type="button"
                  onClick={() => setActiveProjectIndex(index)}
                >
                  <span>0{index + 1}</span>
                  <strong>{project.title}</strong>
                  <small>{project.subtitle}</small>
                </button>
              ))}
            </div>

            <article className="featured-project">
              <ProjectVisual type={activeProject.visual} />
              <div className="project-copy">
                <p className="project-subtitle">{activeProject.subtitle}</p>
                <h3>{activeProject.title}</h3>
                <p className="project-description">{activeProject.description}</p>
                <p className="project-impact">{activeProject.impact}</p>
                <div className="project-tags">
                  {activeProject.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="strengths-section">
          <SectionTitle
            kicker="Professional Edge"
            title="Built for teams that value rigor, pace, and reliable output."
          />
          <div className="strength-list">
            {strengths.map((item) => (
              <article key={item} className="strength-item stagger-item">
                <span className="strength-dot" />
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="contact-section" id="contact">
        <SectionTitle
          kicker="Contact"
          title="Connect on finance, markets, and analyst-track opportunities."
          body="Open to roles where disciplined execution, sharp analysis, and clear communication matter."
        />

        <div className="contact-links">
          <a href="mailto:liricky2021@gmail.com">liricky2021@gmail.com</a>
          <a href="tel:6477038871">647 703 8871</a>
          <a href="https://www.linkedin.com/in/ricky--li/" target="_blank" rel="noreferrer">
            linkedin.com/in/ricky--li
          </a>
        </div>
      </footer>
    </div>
  )
}

function CinematicIntro({ scenes, onComplete }) {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 10000)

    return () => window.clearTimeout(timer)
  }, [onComplete])

  return (
    <section className="cinematic-intro" role="dialog" aria-modal="true" aria-label="Ricky Li cinematic finance opening">
      <div className="intro-grain" />
      <div className="intro-scan" />

      <button className="intro-skip" type="button" onClick={onComplete}>
        Skip / Enter
      </button>

      <div className="intro-scenes">
        {scenes.map((scene, index) => (
          <article
            key={scene.kicker}
            className={`intro-scene intro-scene-${index + 1}`}
            style={{ '--scene-index': index }}
          >
            <img src={scene.image} alt="" />
            <IntroStory mode={scene.mode} />
            <div className="intro-lens-flare" />
            <div className="intro-data-layer" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="intro-scene-index">0{index + 1}</div>
            <div className="intro-caption">
              <span>{scene.kicker}</span>
              <h2>{scene.title}</h2>
              <p>{scene.body}</p>
              <div className="intro-beats">
                {scene.beats.map((beat) => (
                  <i key={beat}>{beat}</i>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="intro-cuts" aria-hidden="true">
        <span className="intro-cut intro-cut-1" />
        <span className="intro-cut intro-cut-2" />
        <span className="intro-cut intro-cut-3" />
        <span className="intro-cut intro-cut-4" />
      </div>

      <div className="intro-final">
        <p>Analyst Profile / Market Systems</p>
        <h1>RICKY LI</h1>
        <strong>Financial Intelligence Analyst</strong>
        <div className="intro-keywords">
          <span>Research</span>
          <span>Markets</span>
          <span>Execution</span>
        </div>
        <button className="intro-enter" type="button" onClick={onComplete}>
          Enter Portfolio
        </button>
      </div>

      <div className="intro-progress" aria-hidden="true">
        <span />
      </div>
    </section>
  )
}

function IntroStory({ mode }) {
  if (mode === 'research') {
    return (
      <div className="intro-story intro-story-research" aria-hidden="true">
        <div className="story-person">
          <img src="./ricky-avatar.png" alt="" />
        </div>
        <div className="story-tablet">
          <span>MARKET OPEN</span>
          <strong>S&P 500 pulls back as rates reset</strong>
          <p>Fed path / Mag 7 rotation / volatility watch</p>
          <i />
        </div>
      </div>
    )
  }

  if (mode === 'idea') {
    return (
      <div className="intro-story intro-story-idea" aria-hidden="true">
        <div className="story-person story-person-quiet">
          <img src="./ricky-avatar.png" alt="" />
        </div>
        <div className="idea-orbit">
          <span>VOL</span>
          <span>FLOW</span>
          <span>EDGE</span>
          <span>RISK</span>
        </div>
        <div className="story-note">
          <strong>THESIS</strong>
          <p>Signal confirmed after noise filter.</p>
        </div>
      </div>
    )
  }

  if (mode === 'system') {
    return (
      <div className="intro-story intro-story-system" aria-hidden="true">
        <div className="story-board">
          <span>OPTIONS MODEL</span>
          <strong>V = Intrinsic + Time Value</strong>
          <p>Delta / Gamma / Vega / Theta</p>
          <div className="payoff-line" />
        </div>
        <div className="story-person story-person-side">
          <img src="./ricky-avatar.png" alt="" />
        </div>
      </div>
    )
  }

  return (
    <div className="intro-story intro-story-execution" aria-hidden="true">
      <div className="trading-terminal">
        <span>OPTIONS EXECUTION</span>
        <div className="terminal-grid">
          <i>SPX -1.4%</i>
          <i>NVDA +0.8%</i>
          <i>IV 32.4</i>
          <i>RISK OK</i>
        </div>
        <strong>ORDER SENT</strong>
      </div>
      <div className="execution-confirm">FILLED</div>
      <div className="story-person story-person-exec">
        <img src="./ricky-avatar.png" alt="" />
      </div>
    </div>
  )
}

function ProjectVisual({ type }) {
  if (type === 'algo') {
    return (
      <div className="project-graphic algo-visual" aria-hidden="true">
        <div className="graphic-grid" />
        <div className="order-book">
          <div className="book-side ask-side">
            <span>ASK</span>
            <b>102.48</b>
            <i />
            <i />
            <i />
          </div>
          <div className="spread-core">
            <span>SPREAD</span>
            <strong>0.06</strong>
          </div>
          <div className="book-side bid-side">
            <span>BID</span>
            <b>102.42</b>
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="algo-path" />
      </div>
    )
  }

  if (type === 'dashboard') {
    return (
      <div className="project-graphic dashboard-visual" aria-hidden="true">
        <div className="dashboard-top">
          <span>TradeLens</span>
          <strong>BUY</strong>
        </div>
        <div className="dashboard-chart">
          <span className="chart-line chart-line-one" />
          <span className="chart-line chart-line-two" />
          <span className="chart-dot" />
        </div>
        <div className="dashboard-widgets">
          <span>Portfolio +8.4%</span>
          <span>12 positions</span>
          <span>LLM summary</span>
        </div>
      </div>
    )
  }

  return (
    <div className="project-graphic portfolio-visual" aria-hidden="true">
      <div className="portfolio-table">
        <div className="table-row table-head">
          <span>Workbook</span>
          <span>Status</span>
          <span>Sync</span>
        </div>
        <div className="table-row">
          <span>Project ID</span>
          <span>Matched</span>
          <span>Live</span>
        </div>
        <div className="table-row">
          <span>Exit record</span>
          <span>Checked</span>
          <span>Live</span>
        </div>
        <div className="table-row">
          <span>Missing tags</span>
          <span>Flagged</span>
          <span>Queued</span>
        </div>
      </div>
      <div className="sync-nodes">
        <span />
        <i />
        <span />
        <i />
        <span />
      </div>
    </div>
  )
}

export default App
