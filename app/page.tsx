const features = [
  {
    number: "01",
    title: "Research & discovery",
    description:
      "A place to investigate questions, compare sources and turn information into clear, useful findings.",
    icon: "⌕",
  },
  {
    number: "02",
    title: "Multi-model thinking",
    description:
      "A modular vision for bringing different AI models and specialist tools into one workflow.",
    icon: "◎",
  },
  {
    number: "03",
    title: "Build & create",
    description:
      "Support for planning projects, understanding code and moving ideas towards working products.",
    icon: "⌘",
  },
  {
    number: "04",
    title: "Data & decisions",
    description:
      "Organise information, examine metrics and make decisions with evidence and clear assumptions.",
    icon: "▥",
  },
  {
    number: "05",
    title: "Connected workflows",
    description:
      "An integration-first approach designed to connect the services and tools you already use.",
    icon: "⌁",
  },
  {
    number: "06",
    title: "Human-controlled automation",
    description:
      "A focus on transparent actions, permission boundaries and verification before important changes.",
    icon: "◈",
  },
];

const principles = [
  ["Clarity", "Useful answers, visible assumptions and understandable results."],
  ["Verification", "Check important information instead of treating every output as fact."],
  ["Control", "Keep people in charge of consequential actions and connected accounts."],
];

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "JARVIS AI",
    applicationCategory: "ProductivityApplication",
    operatingSystem: "Web",
    description:
      "An AI-powered workspace concept for research, reasoning, coding, data analysis and productivity.",
    url: "https://jarvis-nine-tan.vercel.app",
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="nav-shell">
        <a className="brand" href="#home" aria-label="JARVIS AI home">
          <span className="brand-mark">J</span>
          <span>JARVIS<span className="brand-ai">.AI</span></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#capabilities">Capabilities</a>
          <a href="#principles">Principles</a>
          <a className="nav-cta" href="https://github.com/aalwinpaul/jarvis-" target="_blank" rel="noreferrer">
            View on GitHub <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="eyebrow"><span className="status-dot" /> AN INTELLIGENT WORKSPACE</div>
        <h1>Think beyond.<br /><span>Work smarter.</span></h1>
        <p className="hero-copy">
          Meet JARVIS — an AI workspace concept bringing research, reasoning,
          coding and productivity together with a focus on clarity, verification
          and human control.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#capabilities">Explore capabilities <span>→</span></a>
          <a className="button button-secondary" href="https://github.com/aalwinpaul/jarvis-" target="_blank" rel="noreferrer">Explore the project ↗</a>
        </div>
        <div className="hero-note"><span className="line" /> BUILT TO EVOLVE <span className="line" /></div>

        <div className="console-card" aria-label="JARVIS design principles">
          <div className="console-top">
            <div className="window-dots"><i /><i /><i /></div>
            <span>JARVIS / SYSTEM OVERVIEW</span>
            <span className="console-live">● CONCEPT</span>
          </div>
          <div className="console-body">
            <div className="orb-wrap"><div className="orb"><div className="orb-core" /></div></div>
            <div className="console-info">
              <span className="console-label">YOUR AI WORKSPACE</span>
              <h2>One workspace.<br />Many possibilities.</h2>
              <p>Designed around connected tools, thoughtful workflows and accountable automation.</p>
              <div className="console-tags"><span>RESEARCH</span><span>REASONING</span><span>PRODUCTIVITY</span></div>
            </div>
          </div>
          <div className="console-bottom"><span>MODULAR BY DESIGN</span><span>HUMAN-CONTROLLED</span><span>BUILT TO SCALE</span></div>
        </div>
      </section>

      <section className="capabilities section-wrap" id="capabilities">
        <div className="section-heading">
          <div><span className="eyebrow">WHAT JARVIS IS DESIGNED FOR</span><h2>One vision.<br /><span>Multiple capabilities.</span></h2></div>
          <p>A modular foundation for bringing useful AI capabilities into a single, coherent experience.</p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.number}>
              <div className="feature-top"><span className="feature-icon">{feature.icon}</span><span>{feature.number}</span></div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="principles section-wrap" id="principles">
        <div className="principles-panel">
          <span className="eyebrow">THE JARVIS APPROACH</span>
          <h2>Intelligence should be<br /><span>useful. And accountable.</span></h2>
          <div className="principle-list">
            {principles.map(([title, description], index) => (
              <div className="principle" key={title}>
                <span>0{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div><b>↗</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="closing section-wrap">
        <span className="eyebrow">THE JOURNEY STARTS HERE</span>
        <h2>Make room for<br /><span>what comes next.</span></h2>
        <p>JARVIS is being developed as an evolving AI workspace. Follow the project as it grows.</p>
        <a className="button button-primary" href="https://github.com/aalwinpaul/jarvis-" target="_blank" rel="noreferrer">Follow development on GitHub ↗</a>
      </section>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">J</span><span>JARVIS<span className="brand-ai">.AI</span></span></a>
        <span>Independent AI workspace project.</span>
        <span>© {new Date().getFullYear()} JARVIS AI</span>
      </footer>
    </main>
  );
}
