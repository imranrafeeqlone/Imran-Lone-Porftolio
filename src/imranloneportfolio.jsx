import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Skills", "Projects", "Dashboards", "Websites", "Education", "Contact"];

const DASH1_IMG = "data:image/png;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoH...";

const SKILLS = {
  "Languages": ["Python", "C++", "SQL", "JavaScript", "HTML/CSS"],
  "Core CS": ["Data Structures", "Algorithms", "OOP", "Trees & Graphs", "Sparse Matrices"],
  "AI / ML": ["ML Fundamentals", "AI Problem Solving", "Mathematical Logic", "Intelligent Automation"],
  "Data & BI": ["Power BI", "Microsoft Excel", "Data Visualization", "Dashboard Design", "NumPy", "Pandas"],
  "Tools": ["Git & GitHub", "VS Code", "Power Query", "DAX Basics", "Linux Basics"],
};

const PROJECTS = [
  {
    id: "01",
    title: "Sparse Matrix Operations System",
    tags: ["C++", "OOP", "Data Structures"],
    desc: "A complete class-based implementation for sparse matrix operations — addition, subtraction, multiplication, and transpose — with memory-optimized representation.",
    icon: "⬡",
  },
  {
    id: "02",
    title: "Python Academic Projects",
    tags: ["Python", "NumPy", "Pandas"],
    desc: "A suite of Python programs covering control flow, file handling, database connectivity, data processing, and multithreading concepts developed during MCA coursework.",
    icon: "◈",
  },
  {
    id: "03",
    title: "DSA Implementations",
    tags: ["C++", "Python", "Algorithms"],
    desc: "Implementations of arrays, linked lists, trees, graphs, searching and sorting algorithms — both in C++ and Python as part of academic and self-learning practice.",
    icon: "◉",
  },

  {
    id: "05",
    title: "Web Development Practice",
    tags: ["HTML", "CSS", "JavaScript"],
    desc: "Frontend web pages practicing semantic HTML structure, CSS styling, responsive layout basics, and vanilla JavaScript interactions.",
    icon: "⬢",
  },
];

const WEBSITES = [
  {
    id: "WEB-01",
    title: "Hohman Family Dentistry",
    subtitle: "Professional Dental Clinic Website",
    tags: ["HTML", "CSS", "JavaScript", "Responsive", "GitHub Pages"],
    desc: "A premium, fully responsive dentistry clinic website for Doug Hohman DDS & Isaac Hohman DDS. Features a split-hero layout, appointment booking, services showcase, patient testimonials, Google Maps integration, and a polished navy & gold design language.",
    link: "https://imranrafeeqlone.github.io/Hohman-Family-Dentistry/",
    features: [
      "Split-screen hero section",
      "Book Appointment CTA",
      "Services & treatments listing",
      "Patient testimonials",
      "Location & contact info",
      "Mobile-responsive design",
    ],
    stats: [
      ["30+", "Years Served"],
      ["5★", "Patient Rating"],
      ["100%", "Responsive"],
    ],
    accent: "#b8960c",
    accentBg: "rgba(184,150,12,0.08)",
    accentBorder: "rgba(184,150,12,0.25)",
  },
];

const DASHBOARDS = [
  {
    id: "BI-01",
    title: "Sales Dashboard",
    tool: "Power BI",
    desc: "A dark-themed Power BI dashboard tracking ₹79M in total sales across cities, categories, and months — with slicers for Month, City, and Category, plus a geo map showing profit distribution.",
    tags: ["Power BI", "DAX", "Sales Analytics", "Geo Map"],
    features: ["6 KPI cards", "Sales by City & Category", "Monthly trend line", "Payment method donut", "India geo map"],
    imgVar: "sales-dashboard",
  },
  {
    id: "BI-02",
    title: "Sales Performance Dashboard",
    tool: "Power BI",
    desc: "A multi-page Power BI dashboard with ₹38M total sales — featuring monthly trend lines, category breakdown bars, customer payment distribution, and a detailed sub-category rating table.",
    tags: ["Power BI", "Multi-Page", "Revenue Tracking", "DAX"],
    features: ["5 KPI metrics", "Monthly sales trend", "Category bar chart", "Payment donut chart", "Sub-category table"],
  },
];

const EDUCATION = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "University of Kashmir",
    status: "Currently Pursuing",
    subjects: ["Data Structures & Algorithms", "Machine Learning", "Python Programming", "Computer Networks", "OS Concepts", "Software Project Management"],
  },
  {
    degree: "Bachelor of Science — Mathematics",
    school: "Completed",
    status: "Graduated",
    subjects: ["Analytical Thinking", "Mathematical Reasoning", "Logical Problem Solving", "Algorithmic Thinking"],
  },
];

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function AnimSection({ children, delay = 0 }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(32px)",
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
    }}>
      {children}
    </div>
  );
}

function TypeWriter({ text, speed = 48 }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) { clearInterval(t); setDone(true); }
    }, speed);
    return () => clearInterval(t);
  }, [text, speed]);
  return (
    <span>
      {displayed}
      {!done && <span style={{ borderRight: "2px solid #64ffda", animation: "blink 1s step-end infinite" }}>&nbsp;</span>}
    </span>
  );
}

// Dental website screenshot using CSS art (since we can't embed the actual image)
function DentalSitePreview() {
  return (
    <div style={{
      width: "100%", aspectRatio: "16/9", borderRadius: "10px", overflow: "hidden",
      border: "1px solid rgba(184,150,12,0.2)", position: "relative",
      background: "#f5f0e8", fontFamily: "Georgia, serif",
    }}>
      {/* Nav */}
      <div style={{
        background: "#f5f0e8", padding: "8px 20px", display: "flex", justifyContent: "space-between",
        alignItems: "center", borderBottom: "1px solid rgba(0,0,0,0.08)",
      }}>
        <div>
          <div style={{ fontSize: "9px", fontWeight: 700, color: "#1a2a4a", letterSpacing: "0.5px" }}>Hohman Family Dentistry</div>
          <div style={{ fontSize: "6px", color: "#b8960c", letterSpacing: "1px" }}>HOLDREGE, NEBRASKA</div>
        </div>
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          {["ABOUT","SERVICES","WHY US","CONTACT"].map(l => (
            <span key={l} style={{ fontSize: "5.5px", color: "#1a2a4a", letterSpacing: "0.8px", fontFamily: "sans-serif" }}>{l}</span>
          ))}
          <div style={{ background: "#1a2a4a", color: "white", fontSize: "5px", padding: "3px 7px", borderRadius: "2px", letterSpacing: "0.5px", fontFamily: "sans-serif" }}>BOOK APPOINTMENT</div>
        </div>
      </div>

      {/* Hero */}
      <div style={{ display: "flex", height: "calc(100% - 30px)" }}>
        {/* Left */}
        <div style={{ flex: 1, padding: "16px 20px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px" }}>
            <div style={{ width: "16px", height: "1px", background: "#b8960c" }} />
            <span style={{ fontSize: "5px", color: "#b8960c", letterSpacing: "1.5px", fontFamily: "sans-serif" }}>HOLDREGE'S TRUSTED FAMILY PRACTICE</span>
          </div>
          <div style={{ fontSize: "14px", fontWeight: 700, color: "#1a2a4a", lineHeight: 1.3, marginBottom: "10px" }}>
            Exceptional Dental<br />Care for <em style={{ color: "#b8960c" }}>Every</em><br />Smile
          </div>
          <p style={{ fontSize: "6px", color: "#555", lineHeight: 1.7, marginBottom: "12px", fontFamily: "sans-serif" }}>
            Doug Hohman DDS & Isaac Hohman DDS bring<br />
            compassionate, comprehensive dental care to the<br />
            Holdrege community — from routine cleanings to<br />
            complete smile transformations.
          </p>
          <div style={{ display: "flex", gap: "8px" }}>
            <div style={{ background: "#1a2a4a", color: "white", fontSize: "5px", padding: "4px 8px", letterSpacing: "0.5px", fontFamily: "sans-serif" }}>SCHEDULE VISIT</div>
            <div style={{ color: "#1a2a4a", fontSize: "5px", padding: "4px 0", letterSpacing: "0.5px", borderBottom: "1px solid #1a2a4a", fontFamily: "sans-serif" }}>OUR SERVICES</div>
          </div>
        </div>

        {/* Right */}
        <div style={{ width: "42%", background: "#1a2a4a", position: "relative", overflow: "hidden" }}>
          {/* Tooth SVG */}
          <svg viewBox="0 0 120 130" style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-55%)", width: "70%", opacity: 0.2 }}>
            <path d="M60 10 C35 10, 15 30, 15 55 C15 70, 20 80, 25 90 C30 105, 35 120, 45 120 C52 120, 55 110, 60 100 C65 110, 68 120, 75 120 C85 120, 90 105, 95 90 C100 80, 105 70, 105 55 C105 30, 85 10, 60 10Z" fill="white"/>
          </svg>
          {/* 30+ badge */}
          <div style={{
            position: "absolute", top: "6px", right: "6px",
            background: "#b8960c", width: "32px", height: "32px",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          }}>
            <span style={{ fontSize: "10px", fontWeight: 800, color: "white", lineHeight: 1 }}>30+</span>
            <span style={{ fontSize: "4px", color: "rgba(255,255,255,0.9)", textAlign: "center", letterSpacing: "0.3px", fontFamily: "sans-serif" }}>YEARS SERVING<br/>NEBRASKA</span>
          </div>
          {/* Location card */}
          <div style={{
            position: "absolute", bottom: "8px", left: "50%", transform: "translateX(-50%)",
            background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "4px", padding: "6px 10px", textAlign: "center", width: "80%",
          }}>
            <div style={{ fontSize: "5px", color: "rgba(255,255,255,0.5)", letterSpacing: "1.5px", marginBottom: "3px", fontFamily: "sans-serif" }}>OUR LOCATION</div>
            <div style={{ fontSize: "6px", color: "white", fontFamily: "sans-serif" }}>1223 Hill St</div>
            <div style={{ fontSize: "6px", color: "white", fontFamily: "sans-serif" }}>Holdrege, NE 68949</div>
            <div style={{ fontSize: "7px", color: "#b8960c", fontWeight: 700, marginTop: "3px", fontFamily: "sans-serif" }}>(308) 995-4900</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("About");

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
  };

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) setActiveSection(e.target.id);
      });
    }, { threshold: 0.3 });
    NAV_LINKS.forEach(id => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;600;800&display=swap');
      *{box-sizing:border-box;margin:0;padding:0}
      body{background:#040d14;color:#c8d8e8;font-family:'Syne',sans-serif}
      html{scroll-behavior:smooth}
      ::-webkit-scrollbar{width:5px}
      ::-webkit-scrollbar-track{background:#040d14}
      ::-webkit-scrollbar-thumb{background:#1e3a5f;border-radius:10px}
      @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
      @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
      @keyframes pulse{0%,100%{opacity:0.4}50%{opacity:1}}
      @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
      .nav-link{color:#7a99b8;font-family:'Space Mono',monospace;font-size:12px;cursor:pointer;padding:7px 13px;border-radius:4px;transition:color 0.2s,background 0.2s;text-decoration:none;background:none;border:none}
      .nav-link:hover,.nav-link.active{color:#64ffda;background:rgba(100,255,218,0.07)}
      .nav-link.active-web{color:#b8960c !important;background:rgba(184,150,12,0.08) !important}
      .skill-pill{background:rgba(100,255,218,0.07);border:1px solid rgba(100,255,218,0.2);color:#64ffda;font-family:'Space Mono',monospace;font-size:12px;padding:5px 12px;border-radius:100px;white-space:nowrap;transition:background 0.2s,transform 0.2s;cursor:default}
      .skill-pill:hover{background:rgba(100,255,218,0.15);transform:translateY(-2px)}
      .bi-pill{background:rgba(242,200,17,0.07);border:1px solid rgba(242,200,17,0.22);color:#c9a400;font-family:'Space Mono',monospace;font-size:12px;padding:5px 12px;border-radius:100px;white-space:nowrap;transition:background 0.2s,transform 0.2s;cursor:default}
      .bi-pill:hover{background:rgba(242,200,17,0.14);transform:translateY(-2px)}
      .card{background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.07);border-radius:12px;padding:28px;transition:border-color 0.3s,transform 0.3s,background 0.3s}
      .card:hover{border-color:rgba(100,255,218,0.35);background:rgba(100,255,218,0.03);transform:translateY(-4px)}
      .bi-card{background:rgba(255,255,255,0.02);border:1px solid rgba(242,200,17,0.12);border-radius:16px;overflow:hidden;transition:border-color 0.3s,transform 0.3s}
      .bi-card:hover{border-color:rgba(242,200,17,0.38);transform:translateY(-4px)}
      .web-card{background:rgba(255,255,255,0.02);border:1px solid rgba(184,150,12,0.15);border-radius:16px;overflow:hidden;transition:all 0.35s}
      .web-card:hover{border-color:rgba(184,150,12,0.45);transform:translateY(-6px);box-shadow:0 20px 60px rgba(184,150,12,0.08)}
      .tag{font-family:'Space Mono',monospace;font-size:11px;color:#5c9bd4;background:rgba(92,155,212,0.1);border:1px solid rgba(92,155,212,0.2);padding:3px 10px;border-radius:100px}
      .bi-tag{font-family:'Space Mono',monospace;font-size:11px;color:#c9a400;background:rgba(242,200,17,0.08);border:1px solid rgba(242,200,17,0.2);padding:3px 10px;border-radius:100px}
      .web-tag{font-family:'Space Mono',monospace;font-size:11px;color:#b8960c;background:rgba(184,150,12,0.08);border:1px solid rgba(184,150,12,0.22);padding:3px 10px;border-radius:100px}
      .feature-chip{font-size:12px;color:rgba(242,200,17,0.7);background:rgba(242,200,17,0.06);border:1px solid rgba(242,200,17,0.14);padding:4px 10px;border-radius:100px;font-family:'Space Mono',monospace}
      .web-feature{font-size:12px;color:rgba(184,150,12,0.8);font-family:'Space Mono',monospace;display:flex;align-items:center;gap:8px}
      .edu-card{border-left:2px solid rgba(100,255,218,0.3);padding-left:24px}
      .contact-link{display:flex;align-items:center;gap:12px;color:#7a99b8;font-family:'Space Mono',monospace;font-size:13px;text-decoration:none;padding:14px 20px;border-radius:8px;border:1px solid rgba(255,255,255,0.07);background:rgba(255,255,255,0.02);transition:all 0.25s}
      .contact-link:hover{color:#64ffda;border-color:rgba(100,255,218,0.3);background:rgba(100,255,218,0.05);transform:translateX(6px)}
      .section-label{font-family:'Space Mono',monospace;font-size:12px;color:#64ffda;letter-spacing:3px;text-transform:uppercase;margin-bottom:12px}
      .section-title{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(28px,4vw,40px);color:#e8f4ff;margin-bottom:48px}
      .dot-grid{background-image:radial-gradient(rgba(100,255,218,0.12) 1px,transparent 1px);background-size:28px 28px}
      .visit-btn{display:inline-flex;align-items:center;gap:8px;color:white;font-family:'Space Mono',monospace;font-size:13px;text-decoration:none;padding:13px 24px;border-radius:8px;background:#b8960c;transition:all 0.25s;border:none;cursor:pointer;letter-spacing:0.5px}
      .visit-btn:hover{background:#d4a815;transform:translateY(-2px);box-shadow:0 8px 24px rgba(184,150,12,0.35)}
      .stat-box{background:rgba(184,150,12,0.06);border:1px solid rgba(184,150,12,0.18);border-radius:10px;padding:16px 20px;text-align:center}
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div style={{ background: "#040d14", minHeight: "100vh" }}>

      {/* ── NAV ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "rgba(4,13,20,0.92)", backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 clamp(20px,4vw,80px)", height: "64px",
      }}>
        <div style={{ fontFamily: "'Space Mono',monospace", fontSize: "15px", color: "#64ffda", fontWeight: 700, flexShrink: 0 }}>
          <span style={{ color: "#5c9bd4" }}>&lt;</span>imran<span style={{ color: "#5c9bd4" }}>/&gt;</span>
        </div>
        <div style={{ display: "flex", gap: "2px", flexWrap: "wrap", justifyContent: "flex-end" }}>
          {NAV_LINKS.map(l => (
            <button
              key={l}
              className={`nav-link${activeSection === l ? (l === "Websites" ? " active-web" : " active") : ""}`}
              onClick={() => scrollTo(l)}
              style={l === "Websites" ? { color: activeSection === "Websites" ? "#b8960c" : "#9a7a40" } : {}}
            >
              {l === "Websites" ? "🌐 " : ""}{l}
            </button>
          ))}
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="dot-grid" style={{
        minHeight: "100vh", display: "flex", alignItems: "center",
        padding: "100px clamp(20px,8vw,120px) 60px", position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: "20%", right: "10%", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle,rgba(100,255,218,0.06) 0%,transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "15%", left: "5%", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle,rgba(92,155,212,0.07) 0%,transparent 70%)", pointerEvents: "none" }} />

        <div style={{ maxWidth: "800px" }}>
          <div style={{ fontFamily: "'Space Mono',monospace", fontSize: "13px", color: "#64ffda", marginBottom: "20px", animation: "pulse 3s ease-in-out infinite" }}>
            ◉ &nbsp;Available for opportunities
          </div>
          <p style={{ fontFamily: "'Space Mono',monospace", fontSize: "clamp(13px,1.5vw,16px)", color: "#5c9bd4", marginBottom: "12px" }}>Hello, I'm</p>
          <h1 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(38px,7vw,82px)", lineHeight: 1.05, color: "#e8f4ff", marginBottom: "8px", letterSpacing: "-1px" }}>
            Mohammad<br /><span style={{ color: "#64ffda" }}>Imran Lone</span>
          </h1>
          <div style={{ fontFamily: "'Space Mono',monospace", fontSize: "clamp(13px,1.8vw,18px)", color: "#7a99b8", margin: "20px 0 32px", minHeight: "32px" }}>
            <TypeWriter text="MCA Student · Power BI · AI/ML Enthusiast · Problem Solver" />
          </div>
          <p style={{ fontSize: "clamp(14px,1.5vw,17px)", color: "#7a99b8", lineHeight: 1.8, maxWidth: "580px", marginBottom: "44px" }}>
            Building intelligent systems and insightful data dashboards at the intersection of
            mathematics, software engineering, and AI — from Srinagar, J&K.
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            {[
              { label: "View Projects →", color: "#64ffda", bg: "transparent", border: "#64ffda", hbg: "rgba(100,255,218,0.1)", target: "Projects" },
              { label: "▦ Dashboards", color: "#f2c811", bg: "rgba(242,200,17,0.08)", border: "rgba(242,200,17,0.3)", hbg: "rgba(242,200,17,0.16)", target: "Dashboards" },
              { label: "🌐 Websites", color: "#b8960c", bg: "rgba(184,150,12,0.08)", border: "rgba(184,150,12,0.3)", hbg: "rgba(184,150,12,0.18)", target: "Websites" },
              { label: "Get in Touch", color: "#5c9bd4", bg: "rgba(92,155,212,0.1)", border: "rgba(92,155,212,0.3)", hbg: "rgba(92,155,212,0.18)", target: "Contact" },
            ].map(({ label, color, bg, border, hbg, target }) => (
              <button key={label} onClick={() => scrollTo(target)} style={{
                background: bg, border: `1px solid ${border}`, color,
                fontFamily: "'Space Mono',monospace", fontSize: "13px",
                padding: "13px 22px", borderRadius: "6px", cursor: "pointer", transition: "background 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.background = hbg}
                onMouseLeave={e => e.currentTarget.style.background = bg}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ position: "absolute", right: "clamp(20px,8vw,120px)", top: "50%", transform: "translateY(-50%)", animation: "float 6s ease-in-out infinite" }}>
          <svg width="200" height="200" viewBox="0 0 200 200">
            <polygon points="100,20 180,60 180,140 100,180 20,140 20,60" fill="none" stroke="rgba(100,255,218,0.15)" strokeWidth="1"/>
            <polygon points="100,40 160,72 160,128 100,160 40,128 40,72" fill="none" stroke="rgba(92,155,212,0.12)" strokeWidth="1"/>
            <polygon points="100,60 140,82 140,118 100,140 60,118 60,82" fill="none" stroke="rgba(100,255,218,0.1)" strokeWidth="1"/>
            <circle cx="100" cy="100" r="4" fill="rgba(100,255,218,0.5)"/>
            {[[100,20],[180,60],[180,140],[100,180],[20,140],[20,60]].map(([x,y],i) => (
              <circle key={i} cx={x} cy={y} r="2.5" fill="rgba(100,255,218,0.35)"/>
            ))}
          </svg>
        </div>

        <div style={{ position: "absolute", bottom: "32px", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: "11px", color: "#3a5a78", letterSpacing: "2px" }}>SCROLL</span>
          <div style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom,rgba(100,255,218,0.5),transparent)" }} />
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="About" style={{ padding: "100px clamp(20px,8vw,120px)" }}>
        <AnimSection>
          <div className="section-label">01. About</div>
          <h2 className="section-title">Who I Am</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "60px", alignItems: "start" }}>
            <div>
              <p style={{ color: "#8aa8c4", lineHeight: 1.9, fontSize: "clamp(14px,1.5vw,16px)", marginBottom: "20px" }}>
                I'm an MCA student at the University of Kashmir with a strong foundation in Mathematics and a deep passion for building intelligent software and data-driven dashboards.
              </p>
              <p style={{ color: "#8aa8c4", lineHeight: 1.9, fontSize: "clamp(14px,1.5vw,16px)", marginBottom: "32px" }}>
                From a Mathematics degree to a Master's in Computer Applications, my journey has shaped an analytical mindset — with growing expertise in Power BI, Python, and AI/ML.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {[
                  ["📍","Srinagar, Jammu & Kashmir, India"],
                  ["🎓","MCA @ University of Kashmir"],
                  ["🌐","English, Hindi, Punjabi, Gojri, Pahari"],
                ].map(([icon,val]) => (
                  <div key={val} style={{ display: "flex", alignItems: "center", gap: "12px", fontFamily: "'Space Mono',monospace", fontSize: "13px", color: "#7a99b8" }}>
                    <span>{icon}</span><span>{val}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              {[
                { label: "Goal", val: "Software Engineer & AI Developer" },
                { label: "Focus", val: "Power BI, ML, Intelligent Systems" },
                { label: "Currently", val: "Building dashboards & DSA projects" },
                { label: "Learning", val: "Machine Learning, AI algorithms" },
              ].map(({ label, val }) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "16px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <span style={{ fontFamily: "'Space Mono',monospace", fontSize: "12px", color: "#64ffda", letterSpacing: "1px", minWidth: "100px" }}>{label}</span>
                  <span style={{ color: "#c8d8e8", fontSize: "14px", textAlign: "right" }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimSection>
      </section>

      {/* ── SKILLS ── */}
      <section id="Skills" style={{ padding: "100px clamp(20px,8vw,120px)", background: "rgba(255,255,255,0.01)" }}>
        <AnimSection>
          <div className="section-label">02. Skills</div>
          <h2 className="section-title">Technical Arsenal</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "20px" }}>
            {Object.entries(SKILLS).map(([cat, items], ci) => (
              <AnimSection key={cat} delay={ci * 0.08}>
                <div className="card" style={{ height: "100%" }}>
                  <div style={{ fontFamily: "'Space Mono',monospace", fontSize: "11px", color: cat === "Data & BI" ? "#f2c811" : "#64ffda", letterSpacing: "2px", marginBottom: "20px" }}>
                    {String(ci + 1).padStart(2, "0")} · {cat.toUpperCase()}
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {items.map(sk => <span key={sk} className={cat === "Data & BI" ? "bi-pill" : "skill-pill"}>{sk}</span>)}
                  </div>
                </div>
              </AnimSection>
            ))}
          </div>
        </AnimSection>
      </section>

      {/* ── PROJECTS ── */}
      <section id="Projects" style={{ padding: "100px clamp(20px,8vw,120px)" }}>
        <AnimSection>
          <div className="section-label">03. Projects</div>
          <h2 className="section-title">What I've Built</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "24px" }}>
            {PROJECTS.map((p, i) => (
              <AnimSection key={p.id} delay={i * 0.1}>
                <div className="card" style={{ height: "100%" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                    <span style={{ fontSize: "28px", lineHeight: 1, color: "#64ffda" }}>{p.icon}</span>
                    <span style={{ fontFamily: "'Space Mono',monospace", fontSize: "12px", color: "#3a5a78" }}>{p.id}</span>
                  </div>
                  <h3 style={{ color: "#e8f4ff", fontSize: "17px", fontWeight: 700, marginBottom: "12px", lineHeight: 1.4 }}>{p.title}</h3>
                  <p style={{ color: "#7a99b8", fontSize: "14px", lineHeight: 1.8, marginBottom: "20px" }}>{p.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: p.link ? "16px" : "0" }}>
                    {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noreferrer" style={{
                      display: "inline-flex", alignItems: "center", gap: "6px",
                      color: "#64ffda", fontFamily: "'Space Mono',monospace", fontSize: "12px",
                      textDecoration: "none", border: "1px solid rgba(100,255,218,0.25)",
                      padding: "7px 14px", borderRadius: "6px", background: "rgba(100,255,218,0.05)",
                      transition: "background 0.2s",
                    }}
                      onMouseEnter={e => e.currentTarget.style.background = "rgba(100,255,218,0.12)"}
                      onMouseLeave={e => e.currentTarget.style.background = "rgba(100,255,218,0.05)"}>
                      ↗ Live Site
                    </a>
                  )}
                </div>
              </AnimSection>
            ))}
          </div>
        </AnimSection>
      </section>

      {/* ── DASHBOARDS ── */}
      <section id="Dashboards" style={{ padding: "100px clamp(20px,8vw,120px)", background: "rgba(242,200,17,0.015)" }}>
        <AnimSection>
          <div style={{ fontFamily: "'Space Mono',monospace", fontSize: "12px", color: "#f2c811", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "12px" }}>
            04. Dashboards
          </div>
          <h2 className="section-title">Power BI & Data Work</h2>
          <p style={{ color: "#8aa8c4", fontSize: "15px", lineHeight: 1.8, maxWidth: "600px", marginBottom: "52px" }}>
            Interactive dashboards built in Power BI — featuring DAX measures, KPI tracking, dynamic slicers, and multi-dimensional visual analysis.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: "32px" }}>
            {DASHBOARDS.map((d, i) => (
              <AnimSection key={d.id} delay={i * 0.15}>
                <div className="bi-card">
                  {/* Placeholder preview */}
                  <div style={{
                    width: "100%", aspectRatio: "16/9",
                    background: "linear-gradient(135deg,#0d1f35 0%,#162d44 50%,#0d1f35 100%)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    position: "relative", overflow: "hidden",
                  }}>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: "40px", marginBottom: "12px", opacity: 0.6 }}>▦</div>
                      <div style={{ fontFamily: "'Space Mono',monospace", fontSize: "13px", color: "rgba(242,200,17,0.6)" }}>{d.tool} Dashboard</div>
                    </div>
                    <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(90deg,rgba(242,200,17,0.02) 0px,rgba(242,200,17,0.02) 1px,transparent 1px,transparent 40px),repeating-linear-gradient(0deg,rgba(242,200,17,0.02) 0px,rgba(242,200,17,0.02) 1px,transparent 1px,transparent 40px)" }} />
                  </div>
                  <div style={{ padding: "24px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                      <span style={{ fontFamily: "'Space Mono',monospace", fontSize: "11px", color: "rgba(242,200,17,0.45)", letterSpacing: "2px" }}>{d.id}</span>
                      <span style={{ background: "rgba(242,200,17,0.1)", border: "1px solid rgba(242,200,17,0.22)", color: "#f2c811", fontFamily: "'Space Mono',monospace", fontSize: "10px", padding: "3px 10px", borderRadius: "100px" }}>{d.tool}</span>
                    </div>
                    <h3 style={{ color: "#e8f4ff", fontSize: "18px", fontWeight: 700, marginBottom: "10px" }}>{d.title}</h3>
                    <p style={{ color: "#7a99b8", fontSize: "14px", lineHeight: 1.8, marginBottom: "18px" }}>{d.desc}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "16px" }}>
                      {d.features.map(f => <span key={f} className="feature-chip">✓ {f}</span>)}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      {d.tags.map(t => <span key={t} className="bi-tag">{t}</span>)}
                    </div>
                  </div>
                </div>
              </AnimSection>
            ))}
          </div>
        </AnimSection>
      </section>

      {/* ── WEBSITES ── */}
      <section id="Websites" style={{ padding: "100px clamp(20px,8vw,120px)", background: "rgba(184,150,12,0.015)" }}>
        <AnimSection>
          {/* Section header */}
          <div style={{ fontFamily: "'Space Mono',monospace", fontSize: "12px", color: "#b8960c", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "12px" }}>
            05. Websites
          </div>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(28px,4vw,40px)", color: "#e8f4ff", marginBottom: "16px" }}>
            Live Web Projects
          </h2>
          <p style={{ color: "#8aa8c4", fontSize: "15px", lineHeight: 1.8, maxWidth: "620px", marginBottom: "56px" }}>
            Professional, responsive websites designed and developed with modern UI/UX principles —
            deployed live and accessible to real users.
          </p>

          {WEBSITES.map((site, i) => (
            <AnimSection key={site.id} delay={i * 0.1}>
              <div className="web-card" style={{ maxWidth: "1000px" }}>

                {/* Top accent bar */}
                <div style={{ height: "3px", background: `linear-gradient(90deg, ${site.accent}, transparent)` }} />

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "0" }}>

                  {/* Preview pane */}
                  <div style={{ padding: "28px", borderRight: "1px solid rgba(184,150,12,0.1)" }}>
                    <div style={{ marginBottom: "16px" }}>
                      <DentalSitePreview />
                    </div>

                    {/* Stats row */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "10px" }}>
                      {site.stats.map(([num, label]) => (
                        <div key={label} className="stat-box">
                          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "20px", color: "#b8960c", lineHeight: 1 }}>{num}</div>
                          <div style={{ fontFamily: "'Space Mono',monospace", fontSize: "9px", color: "#7a6020", marginTop: "4px", letterSpacing: "0.5px" }}>{label}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Info pane */}
                  <div style={{ padding: "32px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                      <span style={{ fontFamily: "'Space Mono',monospace", fontSize: "11px", color: "rgba(184,150,12,0.45)", letterSpacing: "2px" }}>{site.id}</span>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#22c55e", animation: "pulse 2s infinite" }} />
                        <span style={{ fontFamily: "'Space Mono',monospace", fontSize: "10px", color: "#22c55e" }}>LIVE</span>
                      </div>
                    </div>

                    <h3 style={{ color: "#e8f4ff", fontSize: "clamp(20px,2.5vw,26px)", fontWeight: 800, marginBottom: "4px", lineHeight: 1.2 }}>{site.title}</h3>
                    <p style={{ color: "#b8960c", fontFamily: "'Space Mono',monospace", fontSize: "12px", marginBottom: "20px", letterSpacing: "0.5px" }}>{site.subtitle}</p>

                    <p style={{ color: "#8aa8c4", fontSize: "14px", lineHeight: 1.8, marginBottom: "24px" }}>{site.desc}</p>

                    {/* Features */}
                    <div style={{ marginBottom: "24px" }}>
                      <div style={{ fontFamily: "'Space Mono',monospace", fontSize: "11px", color: "rgba(184,150,12,0.5)", letterSpacing: "1.5px", marginBottom: "12px" }}>FEATURES</div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                        {site.features.map(f => (
                          <div key={f} className="web-feature">
                            <span style={{ color: "#b8960c", fontSize: "14px" }}>◈</span>
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tags */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "28px" }}>
                      {site.tags.map(t => <span key={t} className="web-tag">{t}</span>)}
                    </div>

                    {/* CTA */}
                    <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
                      <a
                        href={site.link}
                        target="_blank"
                        rel="noreferrer"
                        className="visit-btn"
                      >
                        ↗ Visit Live Website
                      </a>
                      <a
                        href={site.link}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          color: "#b8960c", fontFamily: "'Space Mono',monospace", fontSize: "12px",
                          textDecoration: "none", opacity: 0.7, transition: "opacity 0.2s",
                        }}
                        onMouseEnter={e => e.currentTarget.style.opacity = "1"}
                        onMouseLeave={e => e.currentTarget.style.opacity = "0.7"}
                      >
                        imranrafeeqlone.github.io →
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </AnimSection>
          ))}

          {/* More coming soon */}
          <AnimSection delay={0.2}>
            <div style={{
              marginTop: "32px", padding: "28px", borderRadius: "12px",
              border: "1px dashed rgba(184,150,12,0.2)", textAlign: "center",
              background: "rgba(184,150,12,0.02)", maxWidth: "1000px",
            }}>
              <p style={{ color: "#5a4010", fontFamily: "'Space Mono',monospace", fontSize: "13px", letterSpacing: "1px" }}>
                🚀 More websites in development — check back soon
              </p>
            </div>
          </AnimSection>
        </AnimSection>
      </section>

      {/* ── EDUCATION ── */}
      <section id="Education" style={{ padding: "100px clamp(20px,8vw,120px)", background: "rgba(255,255,255,0.01)" }}>
        <AnimSection>
          <div className="section-label">06. Education</div>
          <h2 className="section-title">Academic Journey</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "48px", maxWidth: "700px" }}>
            {EDUCATION.map((e, i) => (
              <AnimSection key={e.degree} delay={i * 0.15}>
                <div className="edu-card">
                  <div style={{ fontFamily: "'Space Mono',monospace", fontSize: "11px", color: "#64ffda", letterSpacing: "2px", marginBottom: "8px" }}>{e.status.toUpperCase()}</div>
                  <h3 style={{ color: "#e8f4ff", fontSize: "clamp(16px,2vw,20px)", fontWeight: 700, marginBottom: "4px" }}>{e.degree}</h3>
                  <p style={{ color: "#5c9bd4", fontFamily: "'Space Mono',monospace", fontSize: "13px", marginBottom: "20px" }}>{e.school}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {e.subjects.map(s => (
                      <span key={s} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "100px", padding: "4px 12px", fontSize: "12px", color: "#8aa8c4" }}>{s}</span>
                    ))}
                  </div>
                </div>
              </AnimSection>
            ))}
          </div>
        </AnimSection>
      </section>

      {/* ── CONTACT ── */}
      <section id="Contact" style={{ padding: "100px clamp(20px,8vw,120px) 140px" }}>
        <AnimSection>
          <div className="section-label">07. Contact</div>
          <h2 className="section-title">Get In Touch</h2>
          <div style={{ maxWidth: "580px" }}>
            <p style={{ color: "#8aa8c4", lineHeight: 1.9, fontSize: "16px", marginBottom: "40px" }}>
              I'm always open to discussing new projects, internships, or just chatting about software, Power BI, and AI. Feel free to reach out!
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { icon: "✉", label: "Email", val: "ilone5494@gmail.com", href: "mailto:ilone5494@gmail.com" },
                { icon: "📱", label: "Phone", val: "+91 9541413818", href: "tel:+919541413818" },
                { icon: "⌥", label: "GitHub", val: "github.com/imranrafeeqlone", href: "https://github.com/imranrafeeqlone" },
                { icon: "◈", label: "LinkedIn", val: "linkedin.com/in/mohammad-imran-lone", href: "https://www.linkedin.com/in/mohammad-imran-lone" },
              ].map(({ icon, label, val, href }) => (
                <a key={label} className="contact-link" href={href} target="_blank" rel="noreferrer">
                  <span style={{ color: "#64ffda", fontWeight: 700, minWidth: "20px" }}>{icon}</span>
                  <span style={{ color: "#3a5a78", minWidth: "80px", letterSpacing: "1px" }}>{label}</span>
                  <span>{val}</span>
                </a>
              ))}
            </div>
          </div>
        </AnimSection>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "24px clamp(20px,8vw,120px)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <span style={{ fontFamily: "'Space Mono',monospace", fontSize: "12px", color: "#3a5a78" }}>&lt;imran /&gt; — Srinagar, J&K, India</span>
        <div style={{ display: "flex", gap: "24px" }}>
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => scrollTo(l)} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Space Mono',monospace", fontSize: "11px", color: "#3a5a78", transition: "color 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.color = "#64ffda"}
              onMouseLeave={e => e.currentTarget.style.color = "#3a5a78"}>
              {l}
            </button>
          ))}
        </div>
        <span style={{ fontFamily: "'Space Mono',monospace", fontSize: "12px", color: "#3a5a78" }}>Built with React · 2025</span>
      </footer>

    </div>
  );
}