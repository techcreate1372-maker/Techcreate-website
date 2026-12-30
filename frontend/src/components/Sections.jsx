import { ArrowUpRight, Github, Linkedin, Instagram, Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { services, projects, team, strengths } from "../data";
import { submitContactForm } from "../services/api";

export function Hero() {
  return <section id="home" className="hero section-pad">
    <div className="container hero-grid">
      <div className="hero-copy">
        <span className="eyebrow"><span className="pulse-dot" /> DIGITAL INNOVATION STUDIO</span>
        <h1>Your vision.<br /><span className="gradient-text">Our technology.</span></h1>
        <p>We build digital solutions that move your business forward. From powerful websites to intelligent software, we turn ideas into experiences.</p>
        <div className="hero-actions">
          <a className="btn" href="/contact">Let's build together <ArrowUpRight size={17} /></a>
          <a className="btn btn-ghost" href="/portfolio">Explore our work</a>
        </div>
        <div className="hero-proof"><span>✦</span> Thoughtful design <i /> Reliable development <i /> Real collaboration</div>
      </div>
      <div className="hero-art" aria-label="Abstract technology dashboard illustration">
        <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
        <div className="art-window">
          <div className="window-bar"><span></span><span></span><span></span><b>TECHCREATE / STUDIO</b></div>
          <div className="art-content">
            <div className="art-sidebar"><i></i><i></i><i></i><i></i></div>
            <div className="art-main">
              <div className="art-heading">Project overview <small>● LIVE</small></div>
              <div className="art-stats"><div><small>Growth</small><b>+28.6%</b></div><div><small>Projects</small><b>24</b></div></div>
              <div className="chart"><div className="chart-line"></div>{[35,52,42,70,59,85,73,96].map((h,i)=><span key={i} style={{height:`${h}%`}} />)}</div>
              <div className="art-bottom"><span></span><span></span><span></span></div>
            </div>
          </div>
        </div>
        <div className="float-chip chip-top">✧ Smart solutions</div><div className="float-chip chip-bottom">↗ Built for growth</div>
      </div>
    </div>
    <div className="container hero-strip"><span>WE TURN IDEAS INTO DIGITAL PRODUCTS</span><span>DESIGN <b>✦</b> DEVELOP <b>✦</b> DELIVER</span></div>
  </section>;
}

export function About() {
  return <section id="about" className="section-pad">
    <div className="container">
      <div className="section-heading"><span className="eyebrow">GET TO KNOW US</span><h2>About <span className="gradient-text">TechCreate</span></h2><p>Technology with purpose. Creativity with direction.</p></div>
      <div className="about-grid">
        <div className="about-copy panel"><span className="mini-label">WHO WE ARE</span><h3>We make technology work for people.</h3><p>TechCreate is a digital solutions team focused on building useful, attractive and reliable products. We bring design, development and problem-solving together to help businesses take their next step.</p><a className="text-link" href="/contact">Talk about your idea <ArrowUpRight size={16}/></a></div>
        <div className="mission-grid">
          <article className="panel mini-panel"><span className="feature-icon">✦</span><h3>Our Vision</h3><p>Make useful technology accessible and create digital experiences people enjoy using.</p></article>
          <article className="panel mini-panel"><span className="feature-icon">◎</span><h3>Our Mission</h3><p>Deliver thoughtful solutions through creativity, collaboration and dependable engineering.</p></article>
          <div className="stat panel"><strong>5</strong><span>Core services</span></div><div className="stat panel"><strong>6</strong><span>Team members</span></div><div className="stat panel"><strong>100%</strong><span>Commitment</span></div>
        </div>
      </div>
    </div>
  </section>;
}

export function Services() {
  return <section id="services" className="section-pad section-tint">
    <div className="container"><div className="section-heading"><span className="eyebrow">WHAT WE DO</span><h2>Our <span className="gradient-text">Services</span></h2><p>Everything you need to build, improve and grow digitally.</p></div>
      <div className="service-grid">{services.map((s,i)=><article className="panel service-card" key={s.title}><div className="service-top"><span className="service-icon">{s.icon}</span><span className="card-number">0{i+1}</span></div><h3>{s.title}</h3><p>{s.text}</p><ul>{s.tags.map(t=><li key={t}>{t}</li>)}</ul><a className="circle-link" href="/contact" aria-label={`Ask about ${s.title}`}><ArrowUpRight size={18}/></a></article>)}</div>
    </div>
  </section>;
}

export function Portfolio() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Websites", "Mobile Apps", "Dashboards", "Software"];
  const shown = filter === "All" ? projects : projects.filter(p=>p.category===filter);
  return <section id="portfolio" className="section-pad">
    <div className="container"><div className="section-heading"><span className="eyebrow">SELECTED WORK</span><h2>Our <span className="gradient-text">Portfolio</span></h2><p>A glimpse of the digital experiences we can create.</p></div>
      <div className="filter-row">{filters.map(f=><button key={f} className={`filter-btn ${filter===f?"active":""}`} onClick={()=>setFilter(f)}>{f}</button>)}</div>
      <div className="portfolio-grid">{shown.map((p,i)=><article className="panel project-card" key={p.title}>
        <div className={`project-preview ${p.tone}`}><div className="mock-browser"><div className="mock-dots">● ● ●</div><div className="mock-layout"><div className="mock-side"></div><div className="mock-body"><div className="mock-title"></div><div className="mock-kpis"><i></i><i></i><i></i></div><div className="mock-graph"></div></div></div></div><span className="project-type">{p.type}</span></div>
        <div className="project-info"><div><h3>{p.title}</h3><p>{p.description}</p></div><span className="project-arrow"><ArrowUpRight size={18}/></span></div>
      </article>)}</div>
      <p className="portfolio-note">These are sample project concepts. Replace them with your team's real completed work before publishing.</p>
    </div>
  </section>;
}

export function Team() {
  return <section id="team" className="section-pad section-tint"><div className="container"><div className="section-heading"><span className="eyebrow">THE PEOPLE BEHIND THE WORK</span><h2>Meet our <span className="gradient-text">Team</span></h2><p>Different skills. One shared vision.</p></div>
    <div className="team-grid">{team.map((person,i)=><article className="panel team-card" key={person.initials}><div className={`avatar avatar-${i+1}`}><span>{person.initials}</span></div><h3>{person.name}</h3><p>{person.role}</p><div className="team-social"><a href="/contact" aria-label={`Contact ${person.name}`}><Linkedin size={16}/></a><a href="/contact" aria-label={`Email ${person.name}`}><Mail size={16}/></a></div></article>)}</div>
    <p className="portfolio-note">Replace the six sample names, roles and initials with your real team details and photographs.</p>
  </div></section>;
}

export function WhyChooseUs() {
  return <section id="why-us" className="section-pad"><div className="container why-grid"><div><span className="eyebrow">WHY TECHCREATE</span><h2>Good ideas deserve <span className="gradient-text">great execution.</span></h2><p className="muted">We combine clear communication, considered design and dependable development to make every project count.</p><a className="btn" href="/contact">Start a conversation <ArrowUpRight size={17}/></a></div>
    <div className="strength-list">{strengths.map(([title,desc],i)=><article className="strength-item" key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{desc}</p></div><CheckCircle2 size={19}/></article>)}</div>
  </div></section>;
}


export function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [status, setStatus] = useState({ type: "", text: "" });
  const [busy, setBusy] = useState(false);

  const email = "techcreate1372@gmail.com";

  const whatsappNumbers = [
    { name: "Yash Patil", number: "919359973874" },
    { name: "Raj Patil", number: "918080212775" }
  ];

  const update = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: "", text: "" });
    setBusy(true);

    try {
      const result = await submitContactForm(form);
      setStatus({
        type: "success",
        text: result.message || "Thanks! Your message has been received."
      });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setStatus({
        type: "error",
        text: `${error.message} You can also email us directly.`
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="contact" className="section-pad section-tint">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">LET'S TALK</span>
          <h2>Contact <span className="gradient-text">Us</span></h2>
          <p>Have an idea? Tell us what you're building.</p>
        </div>

        <div className="contact-grid">
          <div className="panel contact-details">
            <span className="mini-label">GET IN TOUCH</span>
            <h3>Let's create something meaningful.</h3>
            <p>Share a little about your project and we'll get back to you.</p>

            <a className="contact-line" href={`mailto:${email}`}>
              <span><Mail /></span>
              <div>
                <small>EMAIL</small>
                <b>{email}</b>
              </div>
            </a>

            {whatsappNumbers.map(person => (
              <a
                className="contact-line"
                href={`https://wa.me/${person.number}`}
                target="_blank"
                rel="noreferrer"
                key={person.name}
              >
                <span><Phone /></span>
                <div>
                  <small>WHATSAPP · {person.name.toUpperCase()}</small>
                  <b>Chat with {person.name}</b>
                </div>
              </a>
            ))}

            <div className="contact-line">
              <span><MapPin /></span>
              <div>
                <small>LOCATION</small>
                <b>Mumbai, Maharashtra, India</b>
              </div>
            </div>

            <div className="social-row">
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
              <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
            </div>
          </div>

          <form className="panel contact-form" onSubmit={handleSubmit}>
            <h3>Send us a message</h3>

            <label>
              Full name
              <input name="name" value={form.name} onChange={update} placeholder="Your name" minLength="2" maxLength="100" required />
            </label>

            <label>
              Email address
              <input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" maxLength="150" required />
            </label>

            <label>
              Subject
              <input name="subject" value={form.subject} onChange={update} placeholder="What is your project about?" maxLength="150" required />
            </label>

            <label>
              Message
              <textarea name="message" value={form.message} onChange={update} placeholder="Tell us a little about your idea..." rows="5" minLength="10" maxLength="3000" required />
            </label>

            {status.text && (
              <p className={`form-status ${status.type}`} role="status">
                {status.text}
              </p>
            )}

            <button className="btn submit-btn" disabled={busy}>
              {busy ? "Sending..." : "Send Message"} <Send size={16} />
            </button>

            <small className="form-hint">
              Your details are used only to respond to your enquiry.
            </small>
          </form>
        </div>
      </div>
    </section>
  );
}


export function Footer() {
  return <footer className="footer"><div className="container footer-inner"><a className="brand" href="/">
  <img
    src="/techcreate-logo.png"
    alt="TechCreate Logo"
    className="brand-logo"
  />
</a><p>Building digital ideas into meaningful experiences.</p><div className="footer-links"><a href="/about">About</a><a href="/services">Services</a><a href="/portfolio">Portfolio</a><a href="/contact">Contact</a></div><small>© {new Date().getFullYear()} TechCreate. Replace sample details before launch.</small></div></footer>;
}
