import { profile, services, projects, skills, education } from "../data/profile";
import { getRepos, timeAgo } from "../lib/github";

export const revalidate = 600; // rebuild the page with fresh GitHub data every 10 minutes

const LANG_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  PHP: "#4F5D95",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Blade: "#f7523f",
  Dart: "#00B4AB",
  Shell: "#89e051",
};

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 12L12 4M12 4H5.5M12 4V10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default async function Home() {
  const repos = await getRepos(profile.github);
  // Opens Gmail compose in a new tab (mailto links do nothing when no mail app is set up)
  const emailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`;

  return (
    <>
      <header className="nav">
        <div className="container nav-inner">
          <a href="#top" className="logo">Razi ur Rehman</a>
          <nav className="nav-links">
            <a href="#projects">Projects</a>
            <a href="#github">GitHub</a>
            <a href="#skills">Skills</a>
            <a href="#contact" className="btn btn-dark btn-sm">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero container">
          <div className="hero-text">
            <p className="eyebrow">{profile.role}</p>
            <h1>{profile.headline}</h1>
            <p className="lead">{profile.intro}</p>
            <div className="hero-actions">
              <a href="#projects" className="btn btn-dark">View projects</a>
              <a href="#contact" className="btn btn-light">Get in touch</a>
            </div>
          </div>

          <aside className="hero-card">
            <div className="status"><span className="dot" /> Open to full stack and AI roles</div>
            <dl>
              <div><dt>Based in</dt><dd>{profile.location}</dd></div>
              <div><dt>Currently</dt><dd>{profile.currently}</dd></div>
              <div><dt>Main stack</dt><dd>Next.js, FastAPI, PostgreSQL, Laravel</dd></div>
              <div><dt>Email</dt><dd><a href={emailLink} target="_blank" rel="noreferrer">{profile.email}</a></dd></div>
            </dl>
          </aside>
        </section>

        {/* Numbers */}
        <section className="container stats">
          <div><strong>{projects.length}</strong><span>Featured projects</span></div>
          <div><strong>{repos.length || "-"}</strong><span>Public repos on GitHub</span></div>
          <div><strong>2023</strong><span>Building since</span></div>
          <div><strong>BSCS</strong><span>Graduated 2026</span></div>
        </section>

        {/* What I do */}
        <section className="section container">
          <div className="section-head">
            <p className="eyebrow">What I do</p>
            <h2>Practical software, from idea to launch</h2>
          </div>
          <div className="grid-3">
            {services.map((s, i) => (
              <div key={s.title} className="card">
                <span className="num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section section-gray">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Projects</p>
              <h2>Things I have built</h2>
            </div>
            <div className="grid-2">
              {projects.map((p) => (
                <article key={p.name} className="card project">
                  <div className="project-top">
                    <div>
                      <h3>{p.name}</h3>
                      <p className="tagline">{p.tagline}</p>
                    </div>
                    {p.note && <span className="badge">{p.note}</span>}
                  </div>
                  <p>{p.text}</p>
                  <div className="tags">
                    {p.stack.map((t) => <span key={t} className="tag">{t}</span>)}
                  </div>
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noreferrer" className="text-link">
                      View code <Arrow />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Live GitHub repos */}
        <section id="github" className="section container">
          <div className="section-head row">
            <div>
              <p className="eyebrow">Live from GitHub</p>
              <h2>Latest public repositories</h2>
            </div>
            <a href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer" className="btn btn-light btn-sm">
              github.com/{profile.github} <Arrow />
            </a>
          </div>

          {repos.length === 0 ? (
            <p className="muted">Repositories will show here once GitHub is reachable.</p>
          ) : (
            <div className="grid-3">
              {repos.map((r) => (
                <a key={r.id} href={r.url} target="_blank" rel="noreferrer" className="card repo">
                  <div className="repo-top">
                    <h3>{r.name}</h3>
                    <Arrow />
                  </div>
                  <p>{r.description || "No description yet."}</p>
                  <div className="repo-meta">
                    {r.language && (
                      <span><i style={{ background: LANG_COLORS[r.language] || "#94a3b8" }} />{r.language}</span>
                    )}
                    {r.stars > 0 && <span>★ {r.stars}</span>}
                    {r.fork && <span>Fork</span>}
                    <span>Updated {timeAgo(r.pushedAt)}</span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>

        {/* Skills + education */}
        <section id="skills" className="section section-gray">
          <div className="container two-col">
            <div>
              <p className="eyebrow">Skills</p>
              <h2>Tools I work with</h2>
              <div className="skills">
                {skills.map((g) => (
                  <div key={g.group} className="skill-row">
                    <span className="skill-group">{g.group}</span>
                    <div className="tags">
                      {g.items.map((t) => <span key={t} className="tag">{t}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="eyebrow">Education</p>
              <h2>Background</h2>
              <div className="card edu">
                <h3>{education.degree}</h3>
                <p>{education.school}</p>
                <p className="muted">{education.year} · {education.extra}</p>
                <hr />
                <ul>
                  {education.courses.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="container">
          <div className="cta">
            <h2>Have a role or a project in mind?</h2>
            <p>I am open to full-time roles and freelance work. The quickest way to reach me is email.</p>
            <div className="hero-actions">
              <a href={emailLink} target="_blank" rel="noreferrer" className="btn btn-white">Email me: {profile.email}</a>
              {profile.cv && <a href={profile.cv} className="btn btn-outline" target="_blank" rel="noreferrer">Download CV</a>}
            </div>
          </div>
        </section>
      </main>

      <footer className="container footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <div>
          <a href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer">GitHub</a>
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          <a href={emailLink} target="_blank" rel="noreferrer">Email</a>
        </div>
      </footer>
    </>
  );
}
