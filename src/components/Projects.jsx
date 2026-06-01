const projects = [
  {
    num: "01",
    icon: "🌐",
    title: "Celestial Commerce",
    desc: "A full-stack e-commerce platform with real-time inventory management, Stripe payment integration, and a blazing-fast React storefront powered by Node.js + MongoDB.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    demo: "https://devvivekgautam-coder.github.io/casino-demo-project/",
    repo: "https://github.com/devvivekgautam-coder/casino-demo-project",
  },
  {
    num: "02",
    icon: "💬",
    title: "NebulaTalk",
    desc: "Real-time chat application with WebSocket integration, private rooms, media sharing, and end-to-end encrypted messaging for truly cosmic conversations.",
    tags: ["Socket.io", "React", "Redis", "Node.js"],
    demo: "https://devvivekgautam-coder.github.io/Project-Geeta/",
    repo: "https://github.com/devvivekgautam-coder/Project-Geeta",
  },
  {
    num: "03",
    icon: "📊",
    title: "Orbital Analytics",
    desc: "A data visualization dashboard that transforms raw datasets into interactive charts and actionable business insights with stunning visual fidelity.",
    tags: ["Next.js", "D3.js", "TypeScript", "Prisma"],
    demo: "https://devvivekgautam-coder.github.io/JavaScriptProjects/",
    repo: "https://github.com/devvivekgautam-coder/JavaScriptProjects",
  },
  {
    num: "04",
    icon: "🤖",
    title: "AstralBot AI",
    desc: "An intelligent chatbot platform integrated with LLM APIs, capable of customer support automation, content generation, and deep NLP understanding.",
    tags: ["Python", "OpenAI API", "FastAPI", "React"],
    demo: "https://devvivekgautam-coder.github.io/netflixClone/",
    repo: "https://github.com/devvivekgautam-coder/netflixClone",
  },
  {
    num: "05",
    icon: "🎨",
    title: "Divine Portfolio CMS",
    desc: "A headless CMS with a drag-and-drop builder, enabling creators to craft stunning portfolio sites with celestial themes and effortless content management.",
    tags: ["React", "GraphQL", "Sanity", "Next.js"],
    demo: "https://openyourmusicgalaxy.vercel.app/",
    repo: "https://github.com/devvivekgautam-coder/JavaScript-/tree/main/18th-Lecture-TimeFunctions",
  },
  {
    num: "06",
    icon: "🔐",
    title: "GalacticAuth",
    desc: "A secure authentication microservice with OAuth2, JWT tokens, multi-factor authentication, and granular role-based access control for enterprise-grade apps.",
    tags: ["Node.js", "JWT", "OAuth2", "PostgreSQL"],
    demo: "https://devvivekgautam-coder.github.io/portfolium/",
    repo: "https://github.com/devvivekgautam-coder/portfolium",
  },
];

export default function Projects() {
  return (
    <section id="projects">
      <p className="sec-label reveal">What I've Built</p>
      <h2 className="sec-title reveal">Projects</h2>
      <p className="sec-sub reveal">Creations Forged in the Cosmic Forge</p>

      <div className="projects-grid">
        {projects.map((p) => (
          <div className="project-card reveal" key={p.num}>
            <div className="project-num">{p.num}</div>
            <div className="project-icon">{p.icon}</div>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <div className="project-tags">
              {p.tags.map((t) => (
                <span className="ptag" key={t}>{t}</span>
              ))}
            </div>
            <div className="project-links">
              <a href={p.demo} className="proj-link" target="_blank" rel="noreferrer">Live Demo ↗</a>
              <a href={p.repo} className="proj-link" target="_blank" rel="noreferrer">GitHub ↗</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
