import { ArrowUpRight, BookOpen, FlaskConical, GraduationCap, Mail, Microscope, Linkedin, Search, ShieldCheck, Sparkles } from "lucide-react";

const focusAreas = [
  { icon: Search, title: "Crime Scene Investigation", text: "Scene evaluation, documentation, evidence recognition, and systematic search approaches." },
  { icon: Microscope, title: "Forensic Evidence", text: "Evidence collection, preservation, packaging, and the importance of maintaining integrity." },
  { icon: FlaskConical, title: "Applied Forensic Learning", text: "Connecting scientific principles with practical demonstrations, case scenarios, and problem-solving." },
  { icon: ShieldCheck, title: "Forensic Awareness", text: "Encouraging ethical practice, scientific reasoning, and responsible interpretation of evidence." },
];

const teaching = [
  "Crime Scene Investigation",
  "Collection, Preservation & Handling of Evidence",
  "Forensic Science Fundamentals",
  "Practical and Case-Based Learning",
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#home"><span className="brand-mark">DT</span><span>Dolly Thorat</span></a>
        <div className="nav-links">
          <a href="#about">About</a><a href="#teaching">Teaching</a><a href="#research">Research</a><a href="#expertise">Expertise</a><a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href="mailto:dolly.thorat@ghrua.edu.in">Get in touch <ArrowUpRight size={15}/></a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse" /> ACADEMIC PORTFOLIO · FORENSIC SCIENCE</div>
            <h1>Science, evidence<br/> &amp; the pursuit of <em>truth.</em></h1>
            <p className="hero-intro">I’m <strong>Dolly Thorat</strong>, an Assistant Professor in the Department of Forensic Science, passionate about making scientific learning meaningful, practical, and connected to real-world investigation.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#about">Explore my profile <ArrowUpRight size={17}/></a>
              <a className="text-link" href="https://in.linkedin.com/in/dolly-thorat-54a5a425a" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn profile</a>
            </div>
            <div className="hero-meta"><span><b>01</b> Educator</span><i/> <span><b>02</b> Forensic science</span><i/> <span><b>03</b> Research-minded</span></div>
          </div>
          <div className="hero-art" aria-label="Abstract forensic science illustration">
            <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
            <div className="art-center"><div className="fingerprint">◎</div><span>SCIENCE<br/>MEETS EVIDENCE</span></div>
            <div className="art-tag tag-top"><span className="tag-dot"/> OBSERVE</div>
            <div className="art-tag tag-bottom">ANALYSE · INTERPRET · LEARN</div>
            <div className="art-number">FS<br/><b>26</b></div>
          </div>
        </div>
        <div className="hero-bottom"><span>BASED IN INDIA</span><span>TEACHING · FORENSIC EXPERTISE · ACADEMIA</span><span>SCROLL TO DISCOVER ↓</span></div>
      </section>

      <section className="intro-section section-pad" id="about">
        <div className="section-kicker">01 / ABOUT</div>
        <div className="intro-content">
          <p className="big-statement">A curious mind. A scientific approach. A commitment to <em>learning that matters.</em></p>
          <div className="intro-side"><p>I am an Assistant Professor in the Department of Forensic Science. My academic interests centre on forensic education, practical skill development, and helping students understand how scientific methods support the investigation and interpretation of evidence.</p><p className="muted">This portfolio brings together my teaching interests, areas of forensic expertise, academic work, and professional milestones.</p></div>
        </div>
        <div className="stats">
          <div><strong>04<span>+</span></strong><small>Months of teaching experience</small></div>
          <div><strong>01</strong><small>Academic focus: Forensic Science</small></div>
          <div><strong>∞</strong><small>Curiosity for continuous learning</small></div>
        </div>
      </section>

      <section className="teaching-section section-pad" id="teaching">
        <div className="section-kicker">02 / TEACHING</div>
        <div className="section-heading"><h2>Learning through<br/><em>doing &amp; discovery.</em></h2><p>My teaching approach aims to bridge foundational concepts with practical application, encouraging students to observe carefully, think critically, and communicate scientific findings clearly.</p></div>
        <div className="teaching-grid">
          <div className="teaching-card dark-card"><div className="card-icon"><BookOpen/></div><span className="card-label">TEACHING APPROACH</span><h3>Build understanding.<br/>Develop confidence.</h3><p>Concept-led explanations, demonstrations, practical exercises, and case-based discussions.</p><div className="card-index">01 — 04</div></div>
          <div className="subject-list"><span className="list-label">TEACHING INTERESTS</span>{teaching.map((item, i) => <div className="subject-row" key={item}><span>0{i+1}</span><strong>{item}</strong><ArrowUpRight size={18}/></div>)}</div>
        </div>
      </section>

      <section className="expertise-section section-pad" id="expertise">
        <div className="section-kicker">03 / FORENSIC EXPERTISE</div>
        <div className="section-heading"><h2>Scientific thinking<br/><em>in every detail.</em></h2><p>Areas of academic and practical interest within forensic science. These are presented as professional focus areas, not as claims of independent casework credentials.</p></div>
        <div className="expertise-grid">{focusAreas.map((area, i) => { const Icon = area.icon; return <article className="expertise-card" key={area.title}><div className="expertise-top"><Icon size={22}/><span>0{i+1}</span></div><h3>{area.title}</h3><p>{area.text}</p></article>; })}</div>
      </section>

      <section className="research-section section-pad" id="research">
        <div className="section-kicker">04 / RESEARCH & ACADEMIC WORK</div>
        <div className="research-panel">
          <div><div className="eyebrow light"><Sparkles size={14}/> RESEARCH INTERESTS</div><h2>Questions lead<br/>to <em>discovery.</em></h2></div>
          <div className="research-copy"><p>I am interested in the evolving role of scientific methods in forensic investigation and education. This section can grow to feature research projects, publications, conference presentations, workshops, and collaborative work.</p><div className="research-note"><span className="note-line"/><span>ACADEMIC WORK IN PROGRESS</span></div></div>
        </div>
        <div className="placeholder-note"><b>Portfolio update:</b> Add verified publication titles, research topics, DOI links, conference details, and project summaries here as they become available.</div>
      </section>

      <section className="milestones-section section-pad" id="achievements">
        <div className="section-kicker">05 / ACADEMIC PROFILE & MILESTONES</div>
        <div className="milestones-layout"><h2>Every step<br/>adds to the <em>journey.</em></h2><div className="milestone-list"><div className="milestone"><span className="milestone-dot"/><div><small>CURRENT ROLE</small><h3>Assistant Professor</h3><p>Department of Forensic Science</p></div><span className="milestone-date">PRESENT</span></div><div className="milestone"><span className="milestone-dot"/><div><small>PROFESSIONAL EXPERIENCE</small><h3>Teaching experience</h3><p>4 months</p></div><span className="milestone-date">CURRENT</span></div><div className="milestone future"><span className="milestone-dot"/><div><small>TO BE ADDED</small><h3>Education · Certifications · Awards</h3><p>Add verified qualifications, training, honours, and academic achievements.</p></div><span className="milestone-date">NEXT</span></div></div></div>
      </section>

      <footer className="footer section-pad" id="contact">
        <div className="section-kicker">06 / CONTACT</div>
        <div className="footer-main"><div><h2>Let’s connect<br/><em>and collaborate.</em></h2><p>For academic discussions, teaching collaborations, research opportunities, or professional enquiries.</p></div><a className="mail-card" href="mailto:dolly.thorat@ghrua.edu.in"><Mail size={20}/><span><small>EMAIL ME</small><strong>dolly.thorat@ghrua.edu.in</strong></span><ArrowUpRight/></a></div>
        <div className="footer-bottom"><a className="brand" href="#home"><span className="brand-mark">DT</span><span>Dolly Thorat</span></a><span>© {new Date().getFullYear()} Dolly Thorat · Academic Portfolio</span><a href="https://in.linkedin.com/in/dolly-thorat-54a5a425a" target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={13}/></a></div>
      </footer>
    </main>
  );
}
