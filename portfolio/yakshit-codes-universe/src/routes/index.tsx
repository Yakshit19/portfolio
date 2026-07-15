import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import {
  ArrowUp,
  Download,
  Mail,
  Phone,
  Github,
  Linkedin,
  ExternalLink,
  Menu,
  X,
  Code2,
  Server,
  Database,
  Cloud,
  Wrench,
  Layers,
  GraduationCap,
  Trophy,
  Send,
  MapPin,
  Sparkles,
} from "lucide-react";
import resumeAsset from "@/assets/resume.asset.json";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

/* ---------------- Data ---------------- */

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

const SKILL_GROUPS = [
  { title: "Programming", icon: Code2, items: ["C++", "JavaScript", "SQL"] },
  { title: "Frontend", icon: Layers, items: ["HTML5", "CSS3", "JavaScript", "React.js"] },
  { title: "Backend", icon: Server, items: ["Node.js", "Express.js", "REST APIs"] },
  { title: "Database", icon: Database, items: ["MongoDB", "MySQL"] },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    items: ["AWS EC2", "Linux", "Docker", "DNS", "Web Server Config"],
  },
  { title: "Tools", icon: Wrench, items: ["Git", "GitHub", "VS Code", "Postman"] },
];

type Project = {
  title: string;
  description: string;
  tags: string[];
  category: "Web" | "Extension" | "Other";
  github?: string;
  demo?: string;
  placeholder?: boolean;
};

const PROJECTS: Project[] = [
  {
    title: "QR Dine",
    description:
      "A QR-based restaurant menu web application built with the MERN stack. Customers scan a QR code to view menu items, prices and details directly in their mobile browser — no app install, less paper, faster service.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    category: "Web",
    github: "https://github.com/Yakshit19",
  },
  {
    title: "Chrome Extension",
    description:
      "A productivity-focused browser extension built with JavaScript and Chrome APIs, packaging useful utilities directly into the browser toolbar.",
    tags: ["JavaScript", "Chrome APIs", "HTML/CSS"],
    category: "Extension",
    github: "https://github.com/Yakshit19",
  },
  {
    title: "Coming Soon",
    description:
      "A new full-stack project is in the works. Check back soon — or follow along on GitHub.",
    tags: ["MERN", "In progress"],
    category: "Web",
    placeholder: true,
  },
  {
    title: "Coming Soon",
    description:
      "Another experiment exploring cloud deployment on AWS EC2 with Docker and Nginx.",
    tags: ["AWS", "Docker", "Nginx"],
    category: "Other",
    placeholder: true,
  },
];

const PROJECT_FILTERS = ["All", "Web", "Extension", "Other"] as const;

const CONTACT = {
  email: "yakshit1819@gmail.com",
  phone: "+91 82098 42783",
  github: "https://github.com/Yakshit19",
  linkedin: "https://www.linkedin.com/in/yakshit-sharma",
  location: "Udaipur, Rajasthan, India",
};

/* ---------------- Small helpers ---------------- */

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------------- Components ---------------- */

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, mass: 0.2 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left"
    >
      <div className="h-full w-full bg-gradient-to-r from-brand-blue via-brand-purple to-brand-cyan" />
    </motion.div>
  );
}

function ParticleBackground() {
  const particles = useMemo(
    () =>
      Array.from({ length: 22 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 3 + 1,
        delay: Math.random() * 5,
        duration: 6 + Math.random() * 8,
      })),
    [],
  );
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-24 top-24 h-[420px] w-[420px] rounded-full bg-brand-blue/10 blur-3xl animate-blob" />
      <div className="absolute right-[-80px] top-[40%] h-[420px] w-[420px] rounded-full bg-brand-purple/10 blur-3xl animate-blob [animation-delay:-6s]" />
      <div className="absolute bottom-[-100px] left-[30%] h-[500px] w-[500px] rounded-full bg-brand-cyan/[0.06] blur-3xl animate-blob [animation-delay:-3s]" />
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-foreground/15"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.9, 0.2] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function Navbar() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4">
        <nav
          className={`glass-strong flex items-center justify-between rounded-2xl px-4 py-3 transition-all ${
            scrolled ? "shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)]" : ""
          }`}
          aria-label="Primary"
        >
          <button
            onClick={() => scrollToId("home")}
            className="flex items-center gap-2 font-display text-lg font-bold"
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-blue to-brand-purple text-primary-foreground shadow-[0_8px_24px_-8px_var(--brand-purple)]">
              YS
            </span>
            <span className="hidden sm:inline">Yakshit<span className="gradient-text">.</span></span>
          </button>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <li key={n.id}>
                <button
                  onClick={() => scrollToId(n.id)}
                  className={`relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    active === n.id
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {n.label}
                  {active === n.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-br from-brand-blue/25 to-brand-purple/25"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <button
            onClick={() => scrollToId("contact")}
            className="hidden md:inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-brand-blue to-brand-purple px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[0_10px_30px_-12px_var(--brand-purple)] transition hover:brightness-110"
          >
            <Sparkles className="h-4 w-4" /> Let's talk
          </button>

          <button
            className="grid h-10 w-10 place-items-center rounded-lg glass md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass-strong mt-2 rounded-2xl p-2 md:hidden"
            >
              <ul className="grid gap-1">
                {NAV.map((n) => (
                  <li key={n.id}>
                    <button
                      onClick={() => {
                        scrollToId(n.id);
                        setOpen(false);
                      }}
                      className={`w-full rounded-lg px-3 py-2 text-left text-sm ${
                        active === n.id
                          ? "bg-gradient-to-r from-brand-blue/20 to-brand-purple/20 text-foreground"
                          : "text-muted-foreground"
                      }`}
                    >
                      {n.label}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

function TypingRoles() {
  const roles = useMemo(
    () => [
      "Computer Science Engineering Student",
      "Aspiring Full Stack MERN Developer",
      "React · Node.js · MongoDB",
      "Cloud & DevOps Enthusiast",
    ],
    [],
  );
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[i];
    const speed = deleting ? 35 : 65;
    const t = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setTimeout(() => setDeleting(true), 1400);
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setI((v) => (v + 1) % roles.length);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, i, roles]);

  return (
    <span className="inline-flex items-center">
      <span>{text}</span>
      <span className="ml-1 inline-block h-[1em] w-[2px] bg-brand-purple animate-blink" />
    </span>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center px-4 pt-28"
    >
      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass mx-auto mb-6 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs text-muted-foreground"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Available for internships & collaborations
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="text-4xl font-bold leading-tight sm:text-6xl md:text-7xl"
        >
          Hi, I'm <span className="gradient-text">Yakshit Sharma</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground sm:text-xl"
        >
          <TypingRoles />
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mx-auto mt-6 max-w-2xl text-sm text-muted-foreground/90 sm:text-base"
        >
          Computer Science Engineering student with hands-on experience in MERN stack
          development. Skilled in React.js, Node.js, Express.js, MongoDB, REST APIs,
          Git/GitHub, AWS EC2, Linux, Docker, DNS and Web Server Configuration.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            onClick={() => scrollToId("projects")}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[0_20px_60px_-20px_var(--brand-purple)] transition hover:brightness-110"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            View Projects
          </button>
          <a
            href={resumeAsset.url}
            download
            className="glass inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:bg-foreground/5"
          >
            <Download className="h-4 w-4" /> Download Resume
          </a>
          <button
            onClick={() => scrollToId("contact")}
            className="glass inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:bg-foreground/5"
          >
            <Mail className="h-4 w-4" /> Contact Me
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 flex justify-center"
        >
          <div className="h-10 w-6 rounded-full border border-foreground/20 p-1">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.6, repeat: Infinity }}
              className="mx-auto h-2 w-1 rounded-full bg-foreground/40"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-brand-cyan">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">
        <span className="gradient-text">{title}</span>
      </h2>
      {sub && <p className="mt-3 text-muted-foreground">{sub}</p>}
    </div>
  );
}

function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative scroll-mt-24 px-4 py-24 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

function About() {
  const stats = [
    { k: "2+", v: "Years Coding" },
    { k: "5+", v: "Projects Built" },
    { k: "10+", v: "Technologies" },
    { k: "2027", v: "Graduating" },
  ];
  return (
    <Section id="about">
      <SectionHeader eyebrow="About Me" title="Building for the modern web" />
      <div className="grid items-start gap-8 md:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="md:col-span-3 space-y-4 text-muted-foreground"
        >
          <p>
            I'm a passionate software developer who loves shipping full-stack applications
            end to end — from a clean React interface to a well-modeled MongoDB schema
            behind a REST API. I enjoy the whole loop: design, code, deploy, iterate.
          </p>
          <p>
            Beyond the MERN stack, I'm actively exploring cloud and DevOps — spinning up
            AWS EC2 instances, working in Linux, containerizing apps with Docker, and
            configuring web servers, DNS and reverse proxies for real deployments.
          </p>
          <p>
            I care about clean code, thoughtful UI, and problem solving. My goal is to
            grow into a developer who can own products end-to-end and contribute to
            teams building things that matter.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="md:col-span-2 grid grid-cols-2 gap-4"
        >
          {stats.map((s) => (
            <div
              key={s.v}
              className="glass gradient-border rounded-2xl p-5 text-center"
            >
              <div className="text-3xl font-bold gradient-text">{s.k}</div>
              <div className="mt-1 text-xs text-muted-foreground">{s.v}</div>
            </div>
          ))}
          <div className="glass col-span-2 rounded-2xl p-5">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <MapPin className="h-4 w-4 text-brand-cyan" /> Based in India
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Open to remote internships, freelance projects and open-source
              collaboration.
            </p>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills">
      <SectionHeader
        eyebrow="Skills"
        title="Tools I build with"
        sub="A mix of the MERN stack, cloud, and the everyday tools that keep shipping smooth."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((g, i) => {
          const Icon = g.icon;
          return (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="glass gradient-border glow-hover group relative rounded-2xl p-6"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue/30 to-brand-purple/30 text-brand-cyan">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mb-3 text-lg font-semibold">{g.title}</h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span
                    key={it}
                    className="rounded-lg border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground transition group-hover:border-brand-purple/40 group-hover:text-foreground"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4 }}
      className="glass gradient-border glow-hover group relative flex flex-col overflow-hidden rounded-2xl"
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/25 via-brand-purple/20 to-transparent" />
        <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_1px_1px,rgba(30,41,59,0.35)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="font-display text-5xl font-bold text-white/80 transition-transform duration-500 group-hover:scale-110">
            {p.title
              .split(" ")
              .map((w) => w[0])
              .slice(0, 2)
              .join("")}
          </div>
        </div>
        {p.placeholder && (
          <span className="absolute right-3 top-3 glass rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Coming soon
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold">{p.title}</h3>
        <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <span
              key={t}
              className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-5 flex gap-2">
          {p.github && (
            <a
              href={p.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border bg-secondary px-3 py-2 text-xs font-semibold transition hover:bg-foreground/5"
            >
              <Github className="h-3.5 w-3.5" /> GitHub
            </a>
          )}
          {p.demo ? (
            <a
              href={p.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-brand-blue to-brand-purple px-3 py-2 text-xs font-semibold text-primary-foreground"
            >
              <ExternalLink className="h-3.5 w-3.5" /> Live Demo
            </a>
          ) : (
            !p.placeholder && (
              <span className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border bg-secondary px-3 py-2 text-xs font-semibold text-muted-foreground">
                Demo soon
              </span>
            )
          )}
        </div>
      </div>
    </motion.article>
  );
}

function Projects() {
  const [filter, setFilter] = useState<(typeof PROJECT_FILTERS)[number]>("All");
  const list = PROJECTS.filter((p) => filter === "All" || p.category === filter);
  return (
    <Section id="projects">
      <SectionHeader
        eyebrow="Projects"
        title="Things I've built"
        sub="A selection of full-stack apps, extensions and experiments."
      />
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {PROJECT_FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition ${
              filter === f
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {filter === f && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-brand-blue/30 to-brand-purple/30 border border-border"
              />
            )}
            {f}
          </button>
        ))}
      </div>
      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <ProjectCard key={p.title + p.description} p={p} />
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education">
      <SectionHeader eyebrow="Education" title="Academic journey" />
      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-brand-blue via-brand-purple to-transparent md:left-1/2" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative md:grid md:grid-cols-2 md:gap-8"
        >
          <div className="md:text-right md:pr-8">
            <div className="ml-10 md:ml-0 glass gradient-border rounded-2xl p-6">
              <div className="flex items-center gap-2 md:justify-end">
                <GraduationCap className="h-5 w-5 text-brand-cyan" />
                <span className="font-mono text-xs text-brand-cyan">2023 – 2027</span>
              </div>
              <h3 className="mt-3 text-xl font-semibold">
                B.Tech in Computer Science Engineering
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Techno India NJR Institute of Technology
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                Coursework across data structures, algorithms, databases, operating
                systems, computer networks, and web technologies.
              </p>
            </div>
          </div>
          <div className="hidden md:block" />
          <span className="absolute left-4 top-6 h-4 w-4 -translate-x-1/2 rounded-full bg-gradient-to-br from-brand-blue to-brand-purple ring-4 ring-background md:left-1/2" />
        </motion.div>
      </div>
    </Section>
  );
}

function Certifications() {
  const items = [
    { title: "Coming soon", note: "Cloud & DevOps certification in progress" },
    { title: "Coming soon", note: "MERN Stack achievement placeholder" },
    { title: "Coming soon", note: "Competitive coding badge placeholder" },
  ];
  return (
    <Section id="certifications">
      <SectionHeader
        eyebrow="Achievements"
        title="Certifications & wins"
        sub="Placeholders for coding achievements and certifications — updated regularly."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="glass gradient-border glow-hover rounded-2xl p-6"
          >
            <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue/30 to-brand-purple/30 text-brand-cyan">
              <Trophy className="h-5 w-5" />
            </div>
            <h3 className="text-base font-semibold">{it.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{it.note}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    const body = encodeURIComponent(`Hi Yakshit,\n\n${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      `Portfolio message from ${name}`,
    )}&body=${body}`;
    setTimeout(() => {
      setStatus("sent");
      form.reset();
      setTimeout(() => setStatus("idle"), 3000);
    }, 400);
  }
  return (
    <Section id="contact">
      <SectionHeader
        eyebrow="Contact"
        title="Let's build something"
        sub="Have an idea, role, or collaboration in mind? Drop a message."
      />
      <div className="grid gap-8 md:grid-cols-5">
        <div className="md:col-span-2 space-y-4">
          <a
            href={`mailto:${CONTACT.email}`}
            className="glass gradient-border glow-hover flex items-center gap-3 rounded-2xl p-4"
          >
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-brand-blue/30 to-brand-purple/30">
              <Mail className="h-5 w-5 text-brand-cyan" />
            </span>
            <div className="min-w-0">
              <div className="text-xs text-muted-foreground">Email</div>
              <div className="truncate text-sm font-medium">{CONTACT.email}</div>
            </div>
          </a>
          <a
            href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
            className="glass gradient-border glow-hover flex items-center gap-3 rounded-2xl p-4"
          >
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-brand-blue/30 to-brand-purple/30">
              <Phone className="h-5 w-5 text-brand-cyan" />
            </span>
            <div>
              <div className="text-xs text-muted-foreground">Phone</div>
              <div className="text-sm font-medium">{CONTACT.phone}</div>
            </div>
          </a>
          <a
            href={CONTACT.github}
            target="_blank"
            rel="noreferrer"
            className="glass gradient-border glow-hover flex items-center gap-3 rounded-2xl p-4"
          >
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-brand-blue/30 to-brand-purple/30">
              <Github className="h-5 w-5 text-brand-cyan" />
            </span>
            <div>
              <div className="text-xs text-muted-foreground">GitHub</div>
              <div className="text-sm font-medium">@Yakshit19</div>
            </div>
          </a>
          <a
            href={CONTACT.linkedin}
            target="_blank"
            rel="noreferrer"
            className="glass gradient-border glow-hover flex items-center gap-3 rounded-2xl p-4"
          >
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-brand-blue/30 to-brand-purple/30">
              <Linkedin className="h-5 w-5 text-brand-cyan" />
            </span>
            <div>
              <div className="text-xs text-muted-foreground">LinkedIn</div>
              <div className="text-sm font-medium">Yakshit Sharma</div>
            </div>
          </a>
        </div>

        <form
          onSubmit={onSubmit}
          className="glass gradient-border md:col-span-3 space-y-4 rounded-2xl p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Name
              </span>
              <input
                required
                name="name"
                className="w-full rounded-lg border border-border bg-secondary px-3 py-2.5 text-sm outline-none transition placeholder:text-muted-foreground focus:border-brand-purple/60 focus:ring-2 focus:ring-brand-purple/30"
                placeholder="Your name"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Email
              </span>
              <input
                required
                type="email"
                name="email"
                className="w-full rounded-lg border border-border bg-secondary px-3 py-2.5 text-sm outline-none transition placeholder:text-muted-foreground focus:border-brand-purple/60 focus:ring-2 focus:ring-brand-purple/30"
                placeholder="you@example.com"
              />
            </label>
          </div>
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-muted-foreground">
              Message
            </span>
            <textarea
              required
              name="message"
              rows={5}
              className="w-full resize-none rounded-lg border border-border bg-secondary px-3 py-2.5 text-sm outline-none transition placeholder:text-muted-foreground focus:border-brand-purple/60 focus:ring-2 focus:ring-brand-purple/30"
              placeholder="Tell me about your project or role..."
            />
          </label>
          <button
            type="submit"
            disabled={status === "sending"}
            className="group inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[0_20px_60px_-20px_var(--brand-purple)] transition hover:brightness-110 disabled:opacity-70"
          >
            {status === "sent" ? "Message ready — thanks!" : (
              <>
                <Send className="h-4 w-4" /> Send message
              </>
            )}
          </button>
        </form>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-border px-4 py-10 text-center">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm text-muted-foreground">
          Designed & Developed by{" "}
          <span className="gradient-text font-semibold">Yakshit Sharma</span>
        </p>
        <p className="mt-1 text-xs text-muted-foreground/70">
          © {new Date().getFullYear()} — Built with React, TypeScript, Tailwind CSS & Framer Motion.
        </p>
      </div>
    </footer>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-brand-blue to-brand-purple text-primary-foreground shadow-[0_20px_60px_-20px_var(--brand-purple)] transition hover:brightness-110"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

function LoadingScreen() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-background"
        >
          <div className="text-center">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-blue to-brand-purple text-primary-foreground shadow-[0_20px_60px_-20px_var(--brand-purple)] animate-float">
              <span className="font-display text-xl font-bold">YS</span>
            </div>
            <div className="h-1 w-40 overflow-hidden rounded-full bg-foreground/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
                className="h-full w-1/2 bg-gradient-to-r from-brand-blue to-brand-purple"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------------- Root ---------------- */

function Portfolio() {
  const mainRef = useRef<HTMLElement>(null);
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <ParticleBackground />
      <Navbar />
      <main ref={mainRef}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
