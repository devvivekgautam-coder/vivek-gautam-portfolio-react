const skills = [
  "React.js", "Node.js", "JavaScript", "TypeScript",
  "MongoDB", "Express.js", "Next.js", "Tailwind CSS",
  "Git & GitHub", "REST APIs", "Docker", "PostgreSQL",
];

const stats = [
  { num: "20+", label: "Projects" },
  { num: "3+", label: "Years Exp" },
  { num: "15+", label: "Clients" },
  { num: "∞", label: "Passion" },
];

export default function About() {
  return (
    <section id="about">
      <p className="sec-label reveal">Who I Am</p>
      <h2 className="sec-title reveal">About Me</h2>
      <p className="sec-sub reveal">My Sacred Journey Through the Digital Cosmos</p>

      <div className="about-grid">
        {/* Avatar */}
        <div className="about-visual reveal">
          <div className="avatar-wrap">
            <div className="avatar-ring-outer">
              <div className="avatar-dot" />
              <div className="avatar-dot" />
              <div className="avatar-dot" />
              <div className="avatar-dot" />
            </div>
            <div className="avatar-ring-mid" />
            <div className="avatar-core">
              <img src="" alt="Vivek Gautam" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="about-content">
          <h3>Namaste, I'm Vivek Gautam</h3>
          <p>
            A passionate Full Stack Developer with a cosmic curiosity for building beautiful,
            functional, and scalable web applications. I transform raw ideas into digital reality
            with clean, purposeful code.
          </p>
          <p>
            Based in India, I specialize in crafting immersive digital experiences — from
            lightning-fast React frontends to robust Node.js backend architectures. Every project
            is a piece of the universe I help create.
          </p>
          <p>
            When I'm not coding, I explore the cosmos through books, music, and philosophy —
            always seeking the divine patterns hidden beneath technology.
          </p>

          <div className="stats-row">
            {stats.map((s) => (
              <div className="stat-item" key={s.label}>
                <div className="stat-num">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="skills-grid">
            {skills.map((sk) => (
              <span className="skill-tag" key={sk}>{sk}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
