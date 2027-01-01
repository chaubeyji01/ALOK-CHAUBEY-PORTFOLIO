
import Image from "next/image";
import Fx from "./Fx";

const EMAIL = "chaubeyalok23@gmail.com";
const GH = "https:" + "/" + "/github.com/chaubeyji01";
const LI = "https:" + "/" + "/www.linkedin.com/in/alok-chaubey-a705213a9/";

const PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://alok-portfolio1.vercel.app/#alok-chaubey",
  name: "Alok Chaubey",
  url: "https://alok-portfolio1.vercel.app/",
  image: "https://alok-portfolio1.vercel.app/images/alok.png",
  jobTitle: "Aspiring AI & Full Stack Developer",
  description:
    "Alok Chaubey is a B.Tech Computer Science student at Invertis University, Bareilly, Uttar Pradesh. He is exploring Artificial Intelligence, Full Stack Development, Web Development, IoT and Robotics through practical projects.",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Invertis University",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bareilly",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  sameAs: [
    GH,
    LI,
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "Full Stack Development",
    "Web Development",
    "JavaScript",
    "Python",
    "Java",
    "Next.js",
    "IoT",
    "Robotics",
  ],
};

type Project = {
  number: string;
  category: string;
  name: string;
  desc: string;
  tech: string[];
  img: string;
  fit: "cover" | "contain";
  url?: string;
  badge?: string;
};

const PROJECTS: Project[] = [
  {
    number: "01",
    category: "Web App",
    name: "CampusFix",
    desc: "A smart campus platform that simplifies complaint reporting and management. Students can submit complaints, explore statuses, search issues and upvote.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Local Storage"],
    img: "/images/campusfix.jpg",
    fit: "cover",
    url: `${GH}/CampusFix`,
  },
  {
    number: "02",
    category: "IoT Hardware",
    name: "Smart Street Light",
    desc: "An IoT-based intelligent street lighting concept using environmental sensing to control lighting and reduce unnecessary energy use.",
    tech: ["Arduino", "LDR", "ESP32", "Sensors", "IoT"],
    img: "/images/smart-street-light.webp",
    fit: "contain",
    badge: "IoT Prototype",
  },
  {
    number: "03",
    category: "Robotics",
    name: "Bionic Hand",
    desc: "An engineering project exploring human-machine interaction through a robotic hand concept, combining hardware, electronics and control.",
    tech: ["Electronics", "Sensors", "Microcontrollers", "Robotics"],
    img: "/images/bionic-hand.jpg",
    fit: "contain",
    badge: "Robotics Build",
  },
  {
    number: "04",
    category: "Personal",
    name: "Personal Portfolio",
    desc: "A creative digital identity showcasing my engineering journey, technical interests, projects and passion for technology.",
    tech: ["Next.js", "React", "TypeScript", "Animation"],
    img: "/images/personal-portfolio.jpg",
    fit: "cover",
    badge: "Live Site",
  },
  {
    number: "05",
    category: "Embedded Safety",
    name: "AC Overhead Conductor Breakage Detection",
    desc: "An IoT-based safety concept designed to detect abnormal overhead conductor conditions and help improve electrical infrastructure monitoring.",
    tech: ["IoT", "Sensors", "Embedded Systems"],
    img: "/images/ac-overhead-detection.jpg",
    fit: "contain",
    badge: "Safety Concept",
  },
];

const SKILLS = [
  {
    number: "01",
    name: "Web Development",
    description:
      "Building clean, modern, and responsive web applications with React, Next.js, TypeScript fundamentals, HTML, CSS, JavaScript, and full-stack fundamentals.",
  },
  {
    number: "02",
    name: "AI & Machine Learning",
    description:
      "Exploring artificial intelligence and machine learning fundamentals to engineer practical, intelligent software solutions for real-world problems.",
  },
  {
    number: "03",
    name: "IoT & Embedded Systems",
    description:
      "Designing smart connected concepts using Arduino, ESP32, LDR, and environmental sensors for automation, energy efficiency, and electrical safety.",
  },
  {
    number: "04",
    name: "Robotics & Hardware",
    description:
      "Combining electronics, microcontrollers, and control systems to explore human-machine interaction projects like the 3D-printed Bionic Hand.",
  },
  {
    number: "05",
    name: "Programming & Tools",
    description:
      "Writing structured code in Python, Java, and JavaScript, collaborating with Git and GitHub, and continuously sharpening problem-solving skills.",
  },
];

const JOURNEY = [
  { year: "2024", text: "Completed Class 12." },
  {
    year: "2025",
    text: "Started B.Tech CSE at Invertis University, Bareilly.",
  },
  {
    year: "2026",
    text: "Exploring AI, web development, IoT, and robotics projects.",
  },
];

const ABOUT_TEXT =
  "I’m Alok Chaubey, a 2nd-year B.Tech CSE student at Invertis University driven by curiosity and a passion for technology. From IoT hardware and robotics to artificial intelligence and web apps, I turn ambitious ideas into real-world solutions. Let’s build something extraordinary together!";

const MARQUEE_ROW_1 = [
  PROJECTS[0],
  PROJECTS[1],
  PROJECTS[2],
  PROJECTS[3],
  PROJECTS[4],
];

const MARQUEE_ROW_2 = [
  PROJECTS[3],
  PROJECTS[4],
  PROJECTS[0],
  PROJECTS[2],
  PROJECTS[1],
];

function MarqueeTiles({ items }: { items: Project[] }) {
  const repeated = [...items, ...items, ...items];

  return (
    <>
      {repeated.map((item, idx) => (
        <div
          className={`marquee-tile ${item.fit}`}
          key={`${item.number}-${idx}`}
        >
          {item.fit === "contain" && (
            <Image
              src={item.img}
              alt=""
              fill
              aria-hidden
              className="tile-bg"
              sizes="420px"
            />
          )}
          <Image
            src={item.img}
            alt={item.name}
            fill
            className="tile-fg"
            sizes="420px"
          />
        </div>
      ))}
    </>
  );
}

function RevealText({ text }: { text: string }) {
  const words = text.split(" ");
  let charIndex = 0;

  return (
    <>
      {words.map((word, wIdx) => (
        <span className="word-wrap" key={wIdx}>
          {word.split("").map((char, cIdx) => {
            const idx = charIndex++;

            return (
              <span
                className="char"
                key={`${wIdx}-${cIdx}`}
                data-index={idx}
              >
                <span className="char-placeholder" aria-hidden="true">
                  {char}
                </span>
                <span className="char-visible">{char}</span>
              </span>
            );
          })}
          {wIdx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </>
  );
}

export default function Home() {
  return (
    <main className="page-root">
      {/* Google Person Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(PERSON_SCHEMA),
        }}
      />

      <Fx />
      <div className="ambient-bg" aria-hidden="true" />

      {/* ===== HERO SECTION ===== */}
      <section className="hero" id="top">
        <div className="hero-inner">
          <div
            className="fade-in"
            style={{ "--fade-y": "-20px" } as React.CSSProperties}
            data-delay="0"
          >
            <nav className="navbar">
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </nav>
          </div>

          <div
            className="hero-title-wrap fade-in"
            style={{ "--fade-y": "40px" } as React.CSSProperties}
            data-delay="120"
          >
            <h1 className="hero-title hero-heading">Hi, I’m Alok Chaubey</h1>

          </div>

          <div className="hero-center">
            <div
              className="hero-tagline-col fade-in"
              style={{ "--fade-y": "20px" } as React.CSSProperties}
              data-delay="320"
            >
              <p className="hero-tagline">
                B.Tech CSE student crafting AI, web development & IoT projects
              </p>
            </div>

            <div className="hero-portrait-wrap" id="magnetWrap">
              <div
                className="hero-portrait-inner fade-in"
                id="magnetInner"
                style={{ "--fade-y": "30px" } as React.CSSProperties}
                data-delay="260"
              >
                <div className="portrait-glow" aria-hidden="true" />
                <div className="portrait-frame">
                  <Image
                    src="/images/alok.png"
                    alt="Alok Chaubey — Full Stack Developer & Aspiring AI Engineer"
                    fill
                    priority
                    sizes="(max-width: 767px) 88vw, 530px"
                  />
                </div>
              </div>
            </div>

            <div
              className="hero-cta-col fade-in"
              style={{ "--fade-y": "20px" } as React.CSSProperties}
              data-delay="440"
            >
              <a
                href="/resume/Alok-Chaubey-Resume.pdf"
                className="contact-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MARQUEE SECTION ===== */}
      <section
        className="marquee-section"
        id="marqueeSection"
        aria-label="Project gallery"
      >
        <div className="marquee-rows">
          <div className="marquee-clip">
            <div className="marquee-row" id="marqueeRow1">
              <MarqueeTiles items={MARQUEE_ROW_1} />
            </div>
          </div>
          <div className="marquee-clip">
            <div className="marquee-row" id="marqueeRow2">
              <MarqueeTiles items={MARQUEE_ROW_2} />
            </div>
          </div>
        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section className="about-section" id="about">
        <div
          className="about-decor top-left fade-in"
          style={
            { "--fade-x": "-60px", "--fade-y": "0px" } as React.CSSProperties
          }
          data-delay="100"
          aria-hidden="true"
        >
          <span>{"</>"}</span>
          <small>WEB DEV</small>
        </div>

        <div
          className="about-decor bottom-left fade-in"
          style={
            { "--fade-x": "-60px", "--fade-y": "0px" } as React.CSSProperties
          }
          data-delay="220"
          aria-hidden="true"
        >
          <span>AI</span>
          <small>ML BASICS</small>
        </div>

        <div
          className="about-decor top-right fade-in"
          style={
            { "--fade-x": "60px", "--fade-y": "0px" } as React.CSSProperties
          }
          data-delay="150"
          aria-hidden="true"
        >
          <span>ESP32</span>
          <small>IOT LAB</small>
        </div>

        <div
          className="about-decor bottom-right fade-in"
          style={
            { "--fade-x": "60px", "--fade-y": "0px" } as React.CSSProperties
          }
          data-delay="280"
          aria-hidden="true"
        >
          <span>{"{ }"}</span>
          <small>ROBOTICS</small>
        </div>

        <div className="about-content">
          <div className="about-inner">
            <div
              className="fade-in"
              style={{ "--fade-y": "40px" } as React.CSSProperties}
              data-delay="0"
            >
              <h2 className="about-heading hero-heading">About me</h2>
            </div>

            <p className="about-text" id="animatedText" aria-label={ABOUT_TEXT}>
              <RevealText text={ABOUT_TEXT} />
            </p>
          </div>

          <div
            className="fade-in"
            style={{ "--fade-y": "20px" } as React.CSSProperties}
            data-delay="260"
          >
            <a href="#contact" className="contact-btn">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* ===== SKILLS SECTION ===== */}
      <section className="services-section" id="skills">
        <div className="services-bg" aria-hidden="true">
          <Image src="/images/skills-bg.jpg" alt="" fill sizes="100vw" />
        </div>

        <div
          className="services-heading-wrap fade-in"
          style={{ "--fade-y": "40px" } as React.CSSProperties}
          data-delay="0"
        >
          <h2 className="services-heading">Skills</h2>
        </div>

        <div className="services-list">
          {SKILLS.map((skill, i) => (
            <div
              className="service-item-wrap fade-in"
              style={{ "--fade-y": "30px" } as React.CSSProperties}
              data-delay={String(i * 90)}
              key={skill.number}
            >
              {i > 0 && <div className="service-divider" />}
              <div className="service-item">
                <span className="service-number">{skill.number}</span>
                <div className="service-info">
                  <span className="service-name">{skill.name}</span>
                  <span className="service-desc">{skill.description}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== PROJECTS SECTION ===== */}
      <section className="projects-section" id="projects">
        <div className="projects-heading-wrap">
          <div
            className="fade-in"
            style={{ "--fade-y": "40px" } as React.CSSProperties}
            data-delay="0"
          >
            <h2 className="projects-heading hero-heading">Projects</h2>
          </div>
        </div>

        <div className="projects-stack" id="projectCards">
          {PROJECTS.map((project, index) => (
            <div className="project-card-container" key={project.number}>
              <article
                className="project-card"
                style={{ "--stack-i": index } as React.CSSProperties}
                data-project-index={index}
              >
                <div className="project-card-header">
                  <div className="project-card-meta">
                    <span className="project-card-number">
                      {project.number}
                    </span>
                    <div className="project-card-info">
                      <span className="project-card-category">
                        {project.category}
                      </span>
                      <span className="project-card-name">
                        {project.name}
                      </span>
                    </div>
                  </div>

                  {project.url ? (
                    <a
                      href={project.url}
                      className="live-project-btn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View on GitHub
                    </a>
                  ) : (
                    <span className="live-project-btn badge-only">
                      {project.badge}
                    </span>
                  )}
                </div>

                <div className="project-card-body">
                  <div className="project-card-col1">
                    <p className="project-card-desc">{project.desc}</p>
                    <ul className="project-card-tags">
                      {project.tech.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-card-col2">
                    <div className={`project-media ${project.fit}`}>
                      {project.fit === "contain" && (
                        <Image
                          src={project.img}
                          alt=""
                          fill
                          aria-hidden
                          className="media-bg"
                          sizes="(max-width: 767px) 92vw, 62vw"
                        />
                      )}
                      <Image
                        src={project.img}
                        alt={project.name}
                        fill
                        className="media-fg"
                        sizes="(max-width: 767px) 92vw, 62vw"
                      />
                    </div>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* ===== JOURNEY & CONTACT SECTION ===== */}
      <section className="contact-section" id="contact">
        <div className="contact-glow" aria-hidden="true" />

        <div className="contact-inner">
          <div
            className="fade-in"
            style={{ "--fade-y": "40px" } as React.CSSProperties}
            data-delay="0"
          >
            <h2 className="contact-heading hero-heading">Let’s Talk</h2>
          </div>

          <p
            className="contact-sub fade-in"
            style={{ "--fade-y": "20px" } as React.CSSProperties}
            data-delay="120"
          >
            Have an idea or collaboration in mind? I’m always excited to learn,
            build, and push technology forward.
          </p>

          <div
            className="contact-actions fade-in"
            style={{ "--fade-y": "20px" } as React.CSSProperties}
            data-delay="220"
          >
            <a href={`mailto:${EMAIL}`} className="contact-btn">
              {EMAIL}
            </a>
            <a
              href={GH}
              className="live-project-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href={LI}
              className="live-project-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>

          <ol
            className="journey-strip fade-in"
            style={{ "--fade-y": "24px" } as React.CSSProperties}
            data-delay="300"
          >
            {JOURNEY.map((step) => (
              <li key={step.year}>
                <b>{step.year}</b>
                <span>{step.text}</span>
              </li>
            ))}
          </ol>

          <footer className="site-footer">
            <span>© 2026 Alok Chaubey</span>
            <span>Invertis University · Bareilly, UP</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
