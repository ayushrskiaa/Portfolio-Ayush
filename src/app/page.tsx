import Projects from "@/components/Projects";
import {
  ArrowUpRight,
  ArrowUp,
  Plus,
  Server,
  PanelsTopLeft,
  Database,
  Cloud,
} from "lucide-react";
import Hero from "./Hero";

import {
  heroContent,
  experiences,
  contactLinks,
  profileHighlights,
  skillCategories,
} from "@/data/profile";
const stackIcons = [Server, PanelsTopLeft, Database, Cloud];
export default function Home() {
  return (
    <main>
      <Hero />
      <section className="wrap history" id="experience">
        <div className="rayPanel">
          <h2>Experience</h2>
          <div className="animal" id="ray" aria-hidden />
        </div>
        <div className="timeline">
          {experiences.map((job, i) => (
            <details key={job.role + job.company} open={i === 0}>
              <summary>
                <strong>{job.company}</strong>
                <span>{job.role}</span>
                <small>{job.period}</small>
                <Plus size={21} />
              </summary>
              <div className="story">
                <p>{job.summary}</p>
                {job.bullets.map((b) => (
                  <p key={b}>{b}</p>
                ))}
                {job.link && (
                  <a href={job.link}>
                    {job.company} <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </details>
          ))}
        </div>
      </section>

      <Projects />
      <section id="about" className="wrap bio">
        <div>
          <h2>About me</h2>
          <div id="lantern" className="animal" aria-hidden />
        </div>
        <div>
          <p>
            I’m Ayush, a software engineer based in Bengaluru. I studied
            electronics and communication engineering at IIIT Manipur.
          </p>
          <p>
            My favorite part of building software is finding out what slows
            someone down. At DataPlay, that meant interviewing people every week
            about how they read charts. I turned those conversations into Figma
            designs that three engineering teams used to build the product. At
            Zener, it meant tracing slow inspection screens through React and
            down to the API.
          </p>
          <p>
            I’ve also reviewed open-source contributions and helped first-time
            contributors get their changes merged. I ranked 270th out of 27,000
            in GirlScript Summer of Code.
          </p>
          <div className="links">
            {profileHighlights.map((p) => (
              <a key={p.platform} href={p.link}>
                {p.platform}
                <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        </div>
        <div id="stack" className="stack">
          <h3>Tech stack</h3>
          <div className="tools">
            {skillCategories.map(({ title, items, example }, i) => {
              const Icon = stackIcons[i];
              return (
                <article key={title}>
                  <h4>
                    <Icon aria-hidden size={21} strokeWidth={1.6} />
                    {title}
                  </h4>
                  <ul>
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p>{example}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <footer id="contact">
        <div className="wrap">
          <h2>Let’s talk.</h2>
          <p>
            I’m interested in SDE 2 roles across backend and product
            engineering.
          </p>
          <a className="email" href={contactLinks[0].href}>
            {contactLinks[0].value} <ArrowUpRight />
          </a>
          <div className="links">
            {[
              heroContent.ctaSecondary,
              heroContent.ctaPrimary,
              heroContent.ctaThird,
            ].map((l, i) => (
              <a key={l.href} href={l.href}>
                {["GitHub", "LinkedIn", "Résumé"][i]} <ArrowUpRight size={16} />
              </a>
            ))}
            <a href="#top" aria-label="Back to top">
              <ArrowUp />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
