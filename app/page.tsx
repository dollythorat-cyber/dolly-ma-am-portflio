import {
  ArrowUpRight,
  Award,
  Fingerprint,
  GraduationCap,
  Mail,
  ScanLine,
} from "lucide-react";

const teaching = [
  "Crime Scene Investigation",
  "Collection, Preservation & Handling of Evidence",
  "Forensic Science Fundamentals",
  "Practical and Case-Based Learning",
];

const expertise = [
  "Crime Scene Investigation",
  "Forensic Evidence",
  "Applied Forensic Learning",
  "Forensic Awareness",
];

const education = [
  {
    degree: "Master of Science",
    field: "Forensic Science",
    mark: "MSc",
  },
  {
    degree: "Bachelor of Science",
    field: "Forensic Science",
    mark: "BSc",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Dolly Thorat, home">
          Dolly Thorat
        </a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#teaching">Teaching</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Assistant Professor · Forensic Science</p>
          <h1>Science,<br />evidence &amp; truth.</h1>
          <p className="hero-intro">
            I&apos;m Dolly Thorat, an educator focused on making forensic science
            clear, practical, and connected to real-world investigation.
          </p>
          <a className="inline-link" href="#about">
            Learn more <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="forensic-visual" aria-label="Forensic science profile mark">
          <div className="visual-grid" />
          <div className="evidence-tag">
            <span>Evidence No.</span>
            <strong>DT–FS–01</strong>
          </div>
          <div className="fingerprint-mark">
            <Fingerprint size={126} strokeWidth={0.8} aria-hidden="true" />
          </div>
          <div className="scan-label">
            <ScanLine size={15} aria-hidden="true" />
            <span>Observe · Analyse · Interpret</span>
          </div>
          <div className="visual-index">FS / 26</div>
        </div>
      </section>

      <section className="section" id="about">
        <p className="section-label">01 / About</p>
        <div className="section-content">
          <h2>A scientific approach to learning.</h2>
          <div className="copy">
            <p>
              I teach in the Department of Forensic Science, where my interests
              centre on forensic education, practical skill development, and
              helping students understand how scientific methods support the
              investigation and interpretation of evidence.
            </p>
            <p>
              My approach encourages careful observation, critical thinking,
              ethical practice, and clear communication.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="teaching">
        <p className="section-label">02 / Teaching</p>
        <div className="section-content">
          <h2>Learning through doing.</h2>
          <div className="list">
            {teaching.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <p className="section-label">03 / Expertise</p>
        <div className="section-content">
          <h2>Focus areas.</h2>
          <div className="expertise-grid">
            {expertise.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section education-section" id="education">
        <p className="section-label">04 / Education</p>
        <div className="section-content">
          <h2>Built on forensic science.</h2>
          <div className="education-list">
            {education.map((item) => (
              <article className="education-card" key={item.degree}>
                <div className="education-icon">
                  <GraduationCap size={22} aria-hidden="true" />
                </div>
                <div>
                  <p className="education-degree">{item.degree}</p>
                  <h3>{item.field}</h3>
                </div>
                <span className="degree-mark">{item.mark}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section achievement-section" id="achievements">
        <p className="section-label">05 / Achievement</p>
        <div className="achievement-content">
          <div className="achievement-icon">
            <Award size={30} strokeWidth={1.5} aria-hidden="true" />
          </div>
          <div>
            <p className="achievement-kicker">Professional qualification</p>
            <h2>FACT Qualified</h2>
            <p>
              Qualified in FACT, reflecting a strong foundation in forensic
              science and academic proficiency.
            </p>
          </div>
          <span className="achievement-code">FACT / Q</span>
        </div>
      </section>

      <section className="contact" id="contact">
        <p className="section-label">06 / Contact</p>
        <div>
          <h2>Let&apos;s connect.</h2>
          <a
            className="email-link"
            href="mailto:dolly.thorat@ghrua.edu.in"
          >
            <Mail size={18} aria-hidden="true" />
            dolly.thorat@ghrua.edu.in
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </section>

      <footer>
        <span>© {new Date().getFullYear()} Dolly Thorat</span>
        <a
          href="https://in.linkedin.com/in/dolly-thorat-54a5a425a"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </footer>
    </main>
  );
}
