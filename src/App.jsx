import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile, stats, experience, education, featured, projects, skills } from "./data.js";

gsap.registerPlugin(ScrollTrigger);

const Chars = ({ text }) =>
  text.split("").map((c, i) => <span className="char" key={i}>{c}</span>);

function useKarachiTime() {
  const get = () =>
    new Date().toLocaleTimeString("en-US", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit" });
  const [t, setT] = useState(get);
  useEffect(() => {
    const id = setInterval(() => setT(get()), 20000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export default function App() {
  const root = useRef(null);
  const time = useKarachiTime();
  const allSkills = skills.flatMap((s) => s.items);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // Hero intro
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .from(".char", { yPercent: 115, duration: 0.9, stagger: 0.045 })
          .from(".hero-photo", { clipPath: "inset(100% 0% 0% 0%)", duration: 1.2, ease: "power3.inOut" }, 0.1)
          .from(".hero-fade", { y: 24, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.6");

        gsap.to(".hero-photo img", {
          yPercent: 7, ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
        });

        // Section headings
        gsap.utils.toArray(".block h2").forEach((h) =>
          gsap.from(h, { clipPath: "inset(0 100% 0 0)", x: -30, duration: 1, ease: "power3.out",
            scrollTrigger: { trigger: h, start: "top 85%" } })
        );

        // Counters
        gsap.utils.toArray(".count").forEach((el) => {
          const o = { v: 0 };
          gsap.to(o, { v: +el.dataset.to, duration: 1.8, ease: "power2.out",
            onUpdate: () => (el.textContent = Math.round(o.v)),
            scrollTrigger: { trigger: el, start: "top 90%", once: true } });
        });

        // Timeline line draws as you scroll
        gsap.fromTo(".timeline-line", { scaleY: 0 }, { scaleY: 1, ease: "none", transformOrigin: "top",
          scrollTrigger: { trigger: ".timeline", start: "top 70%", end: "bottom 70%", scrub: true } });
        gsap.utils.toArray(".job").forEach((j) =>
          gsap.from(j, { x: 50, opacity: 0, duration: 0.9, ease: "power3.out",
            scrollTrigger: { trigger: j, start: "top 85%" } })
        );

        // Project cards
        gsap.from(".project", { y: 70, rotate: 2, opacity: 0, duration: 0.9, stagger: 0.15, ease: "power3.out", clearProps: "transform,opacity",
          scrollTrigger: { trigger: ".projects", start: "top 80%" } });

        // About image + text
        gsap.from(".about-gif", { scale: 0.9, opacity: 0, duration: 1, ease: "back.out(1.4)",
          scrollTrigger: { trigger: ".about-gif", start: "top 85%" } });

        // Skills marquee
        gsap.to(".marquee-track", { xPercent: -50, repeat: -1, duration: 28, ease: "none" });

        // Skill groups
        gsap.from(".skills > div", { y: 30, opacity: 0, stagger: 0.12, duration: 0.7,
          scrollTrigger: { trigger: ".skills", start: "top 85%" } });

        // Contact
        gsap.from(".contact > *", { y: 30, opacity: 0, stagger: 0.12, duration: 0.8,
          scrollTrigger: { trigger: ".contact", start: "top 80%" } });

        // Background blobs drift
        gsap.utils.toArray(".blob").forEach((b, i) =>
          gsap.to(b, { x: i % 2 ? -80 : 90, y: i === 1 ? 70 : -60, duration: 9 + i * 3, repeat: -1, yoyo: true, ease: "sine.inOut" })
        );

        // Feature videos: reveal, and pause when scrolled away
        gsap.utils.toArray(".feature").forEach((f) => {
          gsap.from(f.querySelector(".player"), { y: 60, opacity: 0, duration: 1, ease: "power3.out",
            scrollTrigger: { trigger: f, start: "top 80%" } });
          gsap.from(f.querySelectorAll(".feature-body > *"), { y: 30, opacity: 0, stagger: 0.15, duration: 0.8,
            scrollTrigger: { trigger: f.querySelector(".feature-body"), start: "top 90%" } });
          const v = f.querySelector("video");
          ScrollTrigger.create({ trigger: v, start: "top bottom", end: "bottom top",
            onLeave: () => v.pause(), onLeaveBack: () => v.pause() });
        });

        // Education + footer
        gsap.from(".edu", { y: 40, opacity: 0, duration: 0.9, scrollTrigger: { trigger: ".edu", start: "top 85%" } });
        gsap.from(".foot-grid > div", { y: 30, opacity: 0, stagger: 0.1, duration: 0.7,
          scrollTrigger: { trigger: ".foot", start: "top 85%" } });
        gsap.from(".foot-mark", { yPercent: 45, opacity: 0, duration: 1.2, ease: "power3.out",
          scrollTrigger: { trigger: ".foot-mark", start: "top 100%" } });

        // WhatsApp pulse
        gsap.fromTo(".wa-ring", { scale: 1, opacity: 0.55 }, { scale: 1.7, opacity: 0, duration: 1.8, repeat: -1, ease: "power1.out" });
        gsap.from(".wa", { scale: 0, duration: 0.6, delay: 1.6, ease: "back.out(2)" });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root}>
      <div className="bg" aria-hidden="true"><i className="blob b1" /><i className="blob b2" /><i className="blob b3" /></div>
      <header className="nav">
        <a href="#top" className="nav-name">Unzila Sheikh</a>
        <nav aria-label="Main">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <p className="status hero-fade">{profile.status}, based in {profile.location}</p>
            <h1 aria-label="Unzila Sheikh">
              <span className="line" aria-hidden="true"><Chars text="Unzila" /></span>
              <span className="line" aria-hidden="true"><Chars text="Sheikh" /></span>
            </h1>
            <p className="intro hero-fade">{profile.intro}</p>
            <div className="hero-actions hero-fade">
              <a className="btn" href="#contact">Get in touch</a>
              <a className="btn ghost" href="#projects">See my projects</a>
            </div>
            <p className="clock hero-fade">It's {time} in Karachi right now</p>
          </div>
          <div className="hero-photo">
            <img src="/unzila.jpg" alt="Portrait of Unzila Sheikh" />
          </div>
        </section>

        <section className="stats" aria-label="At a glance">
          {stats.map((s) => (
            <div key={s.label}>
              <strong><span className="count" data-to={s.to}>0</span></strong>
              <span>{s.label}</span>
            </div>
          ))}
        </section>

        <section id="about" className="block about">
          <div>
            <h2>About me</h2>
            <p>{profile.about}</p>
          </div>
          <img className="about-gif" src="/code.gif" alt="Animation of an API route being typed" />
        </section>

        <section id="experience" className="block">
          <h2>Experience</h2>
          <ol className="timeline">
            <span className="timeline-line" aria-hidden="true" />
            {experience.map((j) => (
              <li className="job" key={j.company}>
                <p className="job-period">{j.period}<span>{j.length}</span></p>
                <div>
                  <h3 className="job-role">{j.role}</h3>
                  <p className="job-co">{j.company}, {j.type}</p>
                  <ul className="job-points">
                    {j.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="education" className="block">
          <h2>Where I studied</h2>
          <div className="edu">
            <p className="job-period">{education.period}<span>{education.length}, {education.status.toLowerCase()}</span></p>
            <div>
              <h3 className="job-role">{education.degree}</h3>
              <p className="job-co">{education.school}</p>
              <p className="edu-about">{education.about}</p>
            </div>
          </div>
        </section>

        <section id="projects" className="block">
          <h2>Things I've built</h2>
          {featured.map((f, i) => (
            <article key={f.title} className={"feature" + (i % 2 ? " alt" : "")}>
              <div className="feature-head">
                <h3>{f.title}</h3>
                <span className="feature-kind">{f.kind}</span>
              </div>
              <div className="player">
                <video src={f.video} poster={f.poster} controls playsInline preload="metadata" aria-label={f.title + " demo video"} />
              </div>
              <div className="feature-body">
                <p>{f.about}</p>
                <div>
                  <ul>{f.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <p className="feature-stack">{f.stack}</p>
                </div>
              </div>
            </article>
          ))}
          <h3 className="sub">More projects</h3>
          <div className="projects">
            {projects.map((p, i) => (
              <a key={p.title} className={"project p" + (i % 4)} href={p.href} target="_blank" rel="noreferrer">
                <h3>{p.title}</h3>
                <p>{p.about}</p>
                <span className="stack">{p.stack}</span>
              </a>
            ))}
          </div>
          <p className="more"><a href={profile.links[0].href} target="_blank" rel="noreferrer">See all repositories on GitHub</a></p>
        </section>

        <section id="skills" className="block">
          <h2>Skills</h2>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.group}><dt>{s.group}</dt><dd>{s.items.join(", ")}</dd></div>
            ))}
          </dl>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...allSkills, ...allSkills, ...allSkills, ...allSkills].map((s, i) => <span key={i}>{s}</span>)}
          </div>
        </div>

        <section id="contact" className="block contact">
          <h2>Let's work together</h2>
          <p>I'm looking for a backend or full stack role. Send me a message and I'll reply within a day.</p>
          <a className="mail" href={"mailto:" + profile.email}>{profile.email}</a>
          <p className="phone">{profile.phoneDisplay}</p>
          <p className="links">
            {profile.links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
            ))}
          </p>
        </section>
      </main>

      <footer className="foot">
        <div className="foot-grid">
          <div>
            <h4>Unzila Sheikh</h4>
            <p>Backend developer who builds web frontends and mobile apps. Based in Karachi and open to work.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#education">Education</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
          </div>
          <div>
            <h4>Contact</h4>
            <a href={"mailto:" + profile.email}>{profile.email}</a>
            <a href={"tel:+" + profile.whatsapp}>{profile.phoneDisplay}</a>
            <a href={"https://wa.me/" + profile.whatsapp} target="_blank" rel="noreferrer">Message on WhatsApp</a>
          </div>
          <div>
            <h4>Elsewhere</h4>
            {profile.links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
            ))}
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} Unzila Sheikh. Designed and built with React and GSAP.</span>
          <a href="#top">Back to top</a>
        </div>
        <p className="foot-mark" aria-hidden="true">Unzila Sheikh</p>
      </footer>

      <a className="wa" href={`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent("Hi Unzila, I saw your portfolio.")}`}
         target="_blank" rel="noreferrer" aria-label="Chat with Unzila on WhatsApp">
        <span className="wa-ring" aria-hidden="true" />
        <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
          <path fill="#fff" d="M16 3.5C9.1 3.5 3.5 9 3.5 15.8c0 2.2.6 4.3 1.7 6.1L3.5 28.5l6.8-1.7c1.7.9 3.7 1.4 5.7 1.4 6.9 0 12.5-5.5 12.5-12.400S22.9 3.5 16 3.500z"/>
          <path fill="#25D366" d="M21.700 19.300c-.3-.2-1.800-.9-2.100-1-.3-.1-.5-.1-.7.2-.2.3-.8 1-1 1.200-.2.2-.4.2-.7.1-1.900-.9-3.100-1.700-4.300-3.600-.3-.5.3-.5.9-1.600.1-.2 0-.4 0-.5l-1-2.300c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.400s1 2.800 1.200 3c.1.2 2 3.100 4.900 4.300 1.800.8 2.500.8 3.400.7.6-.1 1.800-.7 2-1.400.3-.7.3-1.300.2-1.400-.1-.1-.3-.2-.6-.3z"/>
        </svg>
        <span className="wa-tip">Chat on WhatsApp</span>
      </a>
    </div>
  );
}
