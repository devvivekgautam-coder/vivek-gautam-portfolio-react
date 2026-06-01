import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = () => {
    console.log("Form submitted:", form);
  };

  return (
    <section id="contact">
      <p className="sec-label reveal">Let's Connect</p>
      <h2 className="sec-title reveal">Contact</h2>
      <p className="sec-sub reveal">Send a Signal Across the Galaxy</p>

      <div className="contact-wrapper">
        {/* Info */}
        <div className="contact-info reveal">
          <h3>Let's Build Together</h3>
          <p>
            I'm open to freelance projects, full-time opportunities, and cosmic collaborations.
            Whether you have a universe to build or a bug to destroy — reach out.
          </p>

          <div className="contact-detail">
            <div className="contact-detail-icon">📧</div>
            <div>
              <div style={{ fontSize: ".7rem", color: "var(--muted)", fontFamily: "'Orbitron',sans-serif", letterSpacing: "1px", marginBottom: "4px" }}>EMAIL</div>
              <a href="mailto:vivekgautam@email.com">vivekgautam@email.com</a>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-detail-icon">📍</div>
            <div>
              <div style={{ fontSize: ".7rem", color: "var(--muted)", fontFamily: "'Orbitron',sans-serif", letterSpacing: "1px", marginBottom: "4px" }}>LOCATION</div>
              <span style={{ fontSize: ".88rem" }}>India 🇮🇳</span>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-detail-icon">⚡</div>
            <div>
              <div style={{ fontSize: ".7rem", color: "var(--muted)", fontFamily: "'Orbitron',sans-serif", letterSpacing: "1px", marginBottom: "4px" }}>STATUS</div>
              <span style={{ fontSize: ".88rem", color: "#4ade80" }}>● Available for Projects</span>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="contact-form reveal">
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input id="name" name="name" type="text" placeholder="John Doe" value={form.name} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input id="email" name="email" type="email" placeholder="john@example.com" value={form.email} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input id="subject" name="subject" type="text" placeholder="Project Collaboration" value={form.subject} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" placeholder="Tell me about your project..." value={form.message} onChange={handleChange} />
          </div>
          <button className="btn-submit" onClick={handleSubmit}>✦ Send Message</button>
        </div>
      </div>
    </section>
  );
}
