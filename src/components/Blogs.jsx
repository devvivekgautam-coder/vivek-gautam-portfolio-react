const blogs = [
  {
    bg: "linear-gradient(135deg,rgba(139,92,246,.3),rgba(99,102,241,.2))",
    emoji: "🌠",
    cat: "Development",
    date: "May 2026",
    title: "The Art of Writing Clean, Cosmic Code",
    desc: "Exploring the philosophy behind clean code — how naming, design patterns, and architecture can make your codebase feel like a divine masterpiece.",
  },
  {
    bg: "linear-gradient(135deg,rgba(201,162,39,.25),rgba(236,72,153,.15))",
    emoji: "⚛️",
    cat: "React",
    date: "Apr 2026",
    title: "React 19 — What the Universe Brought Us",
    desc: "A deep dive into React 19's new Server Components, Suspense improvements, and how the concurrent model reshapes the way we think about UI rendering.",
  },
  {
    bg: "linear-gradient(135deg,rgba(99,102,241,.25),rgba(139,92,246,.15))",
    emoji: "🚀",
    cat: "Career",
    date: "Mar 2026",
    title: "From Learner to Builder — My Developer Journey",
    desc: "A personal reflection on the trials, breakthroughs, and cosmic moments that shaped me as a developer — and what I wish I knew when I started.",
  },
  {
    bg: "linear-gradient(135deg,rgba(236,72,153,.2),rgba(201,162,39,.15))",
    emoji: "🛡️",
    cat: "Security",
    date: "Feb 2026",
    title: "Web Security Essentials Every Developer Must Know",
    desc: "From XSS to CSRF, SQL injection to JWT misuse — a practical guide to the most critical web security vulnerabilities and how to defend against them.",
  },
  {
    bg: "linear-gradient(135deg,rgba(59,130,246,.25),rgba(139,92,246,.15))",
    emoji: "☁️",
    cat: "DevOps",
    date: "Jan 2026",
    title: "Deploying Full-Stack Apps with Docker & CI/CD",
    desc: "Step-by-step walkthrough of containerizing a Node + React application, setting up GitHub Actions pipelines, and shipping to production seamlessly.",
  },
  {
    bg: "linear-gradient(135deg,rgba(201,162,39,.2),rgba(99,102,241,.15))",
    emoji: "🧠",
    cat: "AI",
    date: "Dec 2025",
    title: "Integrating LLMs into Your Web App — A Practical Guide",
    desc: "Hands-on guide to integrating large language models via APIs into React and Node apps — with real examples, token budgeting, and UX best practices.",
  },
];

export default function Blogs() {
  return (
    <section id="blogs">
      <p className="sec-label reveal">My Thoughts</p>
      <h2 className="sec-title reveal">Blogs</h2>
      <p className="sec-sub reveal">Transmissions from the Stars</p>

      <div className="blogs-grid">
        {blogs.map((b, i) => (
          <div className="blog-card reveal" key={i}>
            <div className="blog-img" style={{ background: b.bg }}>
              {b.emoji}
            </div>
            <div className="blog-body">
              <div className="blog-meta">
                <span className="blog-cat">{b.cat}</span>
                <span className="blog-date">{b.date}</span>
              </div>
              <h3>{b.title}</h3>
              <p>{b.desc}</p>
              <a href="#" className="blog-read">Read Article →</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
