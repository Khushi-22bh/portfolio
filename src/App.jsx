import React, { useState, useEffect, useRef } from "react";
import {
  Code,
  Terminal,
  Cpu,
  Layers,
  Award,
  BookOpen,
  Mail,
  Phone,
  Linkedin,
  Github,
  ExternalLink,
  ChevronRight,
  FileText,
  Users,
  Compass,
  Check,
  Copy,
  Sparkles,
  ArrowUpRight,
  Eye,
  X,
  Play,
  Pause,
} from "lucide-react";

export default function App() {
  const profilePhotoUrl = "/profile.jpg";
  const experienceLetterUrl = "/webbee-experience-letter.pdf";

  const [motionActive, setMotionActive] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [selectedTechProject, setSelectedTechProject] = useState(null);
  const [showLetterModal, setShowLetterModal] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    let mouse = { x: width * 0.5, y: height * 0.3 };
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);

    const rings = [
      { radius: 180, speed: 0.0006, color: "rgba(217, 119, 6, 0.07)", phase: 0 },
      { radius: 320, speed: -0.0004, color: "rgba(16, 185, 129, 0.06)", phase: 2 },
      { radius: 460, speed: 0.0003, color: "rgba(217, 119, 6, 0.05)", phase: 4 },
      { radius: 620, speed: -0.0002, color: "rgba(100, 116, 139, 0.04)", phase: 1 },
    ];

    const nodes = Array.from({ length: 28 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      size: Math.random() * 2.5 + 1.2,
      shape: Math.random() > 0.5 ? "circle" : "square",
    }));

    let time = 0;
    const render = () => {
      if (!motionActive) {
        ctx.clearRect(0, 0, width, height);
        return;
      }
      ctx.clearRect(0, 0, width, height);
      time += 1;

      rings.forEach((ring) => {
        ctx.save();
        ctx.beginPath();
        const offsetX = Math.sin(time * ring.speed + ring.phase) * 60 + (mouse.x - width / 2) * 0.04;
        const offsetY = Math.cos(time * ring.speed + ring.phase) * 60 + (mouse.y - height / 2) * 0.04;
        ctx.arc(width / 2 + offsetX, height / 2.6 + offsetY, ring.radius, 0, Math.PI * 2);
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([8, 12]);
        ctx.stroke();
        ctx.restore();
      });

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0) n.x = width;
        if (n.x > width) n.x = 0;
        if (n.y < 0) n.y = height;
        if (n.y > height) n.y = 0;

        ctx.fillStyle = "rgba(180, 83, 9, 0.22)";
        if (n.shape === "circle") {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(n.x - n.size, n.y - n.size, n.size * 2, n.size * 2);
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dist = Math.hypot(n.x - n2.x, n.y - n2.y);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.strokeStyle = `rgba(217, 119, 6, ${0.09 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [motionActive]);

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2200);
  };

  const projects = [
    {
      id: "crewiq",
      title: "CrewIQ",
      category: "agents",
      tags: ["FastAPI", "React", "Gemini API", "Vector Match"],
      badge: "Hackathon Finalist",
      desc: "Autonomous team formation platform matching hackathon builders using multidimensional vector analysis of skills, roles, and project requirements.",
      architecture: "Deployed live on Render. Leverages FastAPI backend with Gemini embeddings for semantic matching and React dynamic UI.",
    },
    {
      id: "binsight",
      title: "BinSight (Edge AI)",
      category: "systems",
      tags: ["ExecuTorch", "PyTorch", "Raspberry Pi", "Edge Vision"],
      badge: "Real-time Edge PoC",
      desc: "Point-of-disposal waste segregation engine running an optimized neural vision model locally on low-power hardware without internet dependence.",
      architecture: "Quantized PyTorch vision backbone compiled with ExecuTorch for ARM64. Achieves sub-45ms latency with 0% external cloud telemetry.",
    },
    {
      id: "studyflow",
      title: "StudyFlow Agent",
      category: "agents",
      tags: ["LangChain", "Python", "LLM APIs", "Adaptive"],
      badge: "Agent System",
      desc: "Autonomous academic planner that parses raw course syllabi into dynamic milestone roadmaps, adjusting deadlines based on ongoing progress.",
      architecture: "LangChain orchestration pipeline parsing unstructured PDF syllabi into deterministic dependency graphs with active replanning loops.",
    },
    {
      id: "braille",
      title: "Braille Vision",
      category: "systems",
      tags: ["PyTorch", "OpenCV", "Python", "Accessibility"],
      badge: "Assistive Tech",
      desc: "Computer vision pipeline that detects physical embossed Braille characters from camera frames and converts them into natural English text.",
      architecture: "Custom lightweight bounding box detection model processing camera frames at 30 FPS, mapped to a phonetic Grade-1 Braille decoding matrix.",
    },
    {
      id: "paypulse",
      title: "PayPulse",
      category: "fullstack",
      tags: ["Python", "FastAPI", "React", "LLM Extraction"],
      badge: "Financial AI",
      desc: "Expense intelligence tool that scans bank transaction statements and vendor invoices to detect stealth recurring subscriptions and billing anomalies.",
      architecture: "Hybrid heuristic parser and LLM extraction pipeline with deterministic regex fallback for 99.8% precision on transaction data.",
    },
    {
      id: "social-audit",
      title: "Social Audit App",
      category: "fullstack",
      tags: ["Android", "Java", "REST APIs", "Offline SQLite"],
      badge: "Civic Tech",
      desc: "Field-ready mobile application engineered for civic volunteers to log real-time primary school meal quality and infrastructure audits.",
      architecture: "Built with native Java on Android. Features offline-first SQLite database synchronization with encrypted cloud reconciliation.",
    },
  ];

  const filteredProjects =
    activeTab === "all" ? projects : projects.filter((p) => p.category === activeTab);

  const hackathons = [
    {
      event: "BuildX Hackathon (NSUT Delhi)",
      result: "Finalist (Selected from 900+)",
      highlight: "8-hour offline sprint at NSUT Delhi building rapid edge prototypes.",
    },
    {
      event: "Nerds AI Quest",
      result: "Rank 2 • Runner Up",
      highlight: "Ranked 2nd for rapid LLM system design and conversational AI execution.",
    },
    {
      event: "DevCrest Buildathon '26",
      result: "Top 5 Finalist (CrewIQ)",
      highlight: "Built and deployed CrewIQ live on Render for the TeamForge problem statement.",
    },
    {
      event: "Elite Coders Open Source Hackathon",
      result: "Top 200 Finalist",
      highlight: "Selected among thousands of nationwide applicants for open-source engineering.",
    },
    {
      event: "Kshitij '26 (IIT Kharagpur)",
      result: "National Finalist",
      highlight: "Competed on campus at IIT Kharagpur in Source Code and Ideathon sprints.",
    },
    {
      event: "International English Olympiad (SilverZone)",
      result: "Rank 1 • Gold Medalist",
      highlight: "Demonstrated national-level proficiency in written grammar and communication.",
    },
    {
      event: "District Karate Championship",
      result: "Gold Medalist",
      highlight: "Competitive martial artist holding top honors at the district level.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#24272e] font-sans antialiased selection:bg-[#fde68a] selection:text-[#78350f] relative overflow-x-hidden">
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0 opacity-80"
      />

      {showLetterModal && (
        <div className="fixed inset-0 z-50 bg-[#1e2025]/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#e5ded4] rounded-2xl w-full max-w-4xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#eee7dc] flex items-center justify-between bg-[#fbf9f6]">
              <div>
                <h3 className="text-base font-bold text-[#1e2128]">
                  WebBee eSolutions • Experience Letter
                </h3>
                <p className="text-xs text-[#717784] font-mono mt-0.5">
                  Employee ID: W301 • 24 June 2026 - 24 July 2026
                </p>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={experienceLetterUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 text-xs font-medium rounded-lg bg-[#f4ece1] text-[#92400e] hover:bg-[#ebdcc8] transition-colors flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Open Full File
                </a>
                <button
                  onClick={() => setShowLetterModal(false)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[#595f6c] hover:bg-[#ebdcc8] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-[#ede8e1] p-3 overflow-hidden flex items-center justify-center">
              <iframe
                src={experienceLetterUrl}
                title="WebBee Experience Letter"
                className="w-full h-full min-h-[550px] rounded-lg border border-[#dfd7cc] bg-white shadow-inner"
              />
            </div>
          </div>
        </div>
      )}

      {selectedTechProject && (
        <div className="fixed inset-0 z-50 bg-[#1e2025]/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#e5ded4] rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setSelectedTechProject(null)}
              className="absolute top-4 right-4 text-[#717784] hover:text-[#1e2128] p-1.5 rounded-lg hover:bg-[#f5ede3] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 text-[11px] font-mono font-medium rounded bg-[#fef3c7] text-[#92400e] border border-[#fde68a]">
                {selectedTechProject.badge}
              </span>
            </div>
            <h3 className="text-xl font-bold text-[#1e2128]">
              {selectedTechProject.title}
            </h3>
            <p className="text-sm text-[#595f6c] mt-2 leading-relaxed">
              {selectedTechProject.desc}
            </p>

            <div className="mt-5 p-4 rounded-xl bg-[#faf6f0] border border-[#ede3d5]">
              <h4 className="text-xs font-mono font-bold tracking-wider text-[#92400e] uppercase mb-1.5 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5" /> Technical Architecture
              </h4>
              <p className="text-xs text-[#444a56] font-mono leading-relaxed">
                {selectedTechProject.architecture}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {selectedTechProject.tags.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 text-xs font-mono bg-[#f4ece1] text-[#6b7280] rounded-md"
                >
                  #{t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-[#faf8f5]/85 backdrop-blur-md border-b border-[#ede5d8]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-bold tracking-tight text-base text-[#1e2128]">
              Khushi Bhardwaj
            </span>
            <span className="hidden sm:inline-block text-xs font-mono px-2 py-0.5 rounded-full bg-[#fef3c7] text-[#92400e] border border-[#fde68a]">
              AI Systems & Agent Developer
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setMotionActive(!motionActive)}
              className="text-xs font-mono flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#e5ddd1] bg-white text-[#5c6370] hover:bg-[#f5ede3] transition-colors"
            >
              {motionActive ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#b45309]" /> Motion On
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#9ca3af]" /> Motion Paused
                </>
              )}
            </button>

            <a
              href="#contact"
              className="text-xs font-semibold px-4 py-2 rounded-lg bg-[#b45309] text-white hover:bg-[#92400e] transition-all shadow-sm active:scale-95"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12 space-y-16 relative z-10">
        <section className="pt-4 pb-2">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ecfdf5] border border-[#a7f3d0] text-xs font-mono text-[#047857]">
                <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></span>
                Available for Software Engineering & AI Roles
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#17191e] leading-[1.15]">
                Engineering agent systems, LLM infrastructure, and offline edge tools.
              </h1>

              <p className="text-base sm:text-lg text-[#555b68] leading-relaxed max-w-2xl">
                Computer Science undergraduate at Jaypee University Anoopshahr
                (CGPA: 9.0). I build autonomous workflows, custom vision pipelines,
                and resilient full-stack applications with production reliability and direct civic impact.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://github.com/Khushi-22bh"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-white border border-[#e2d8cb] text-sm font-semibold text-[#1e2128] hover:bg-[#f7efe4] flex items-center gap-2 transition-all shadow-sm"
                >
                  <Github className="w-4 h-4" /> github.com/Khushi-22bh
                </a>

                <a
                  href="https://linkedin.com/in/khushi-bhardwaj-907673322"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-white border border-[#e2d8cb] text-sm font-semibold text-[#1e2128] hover:bg-[#f7efe4] flex items-center gap-2 transition-all shadow-sm"
                >
                  <Linkedin className="w-4 h-4 text-[#0284c7]" /> LinkedIn Profile
                </a>

                <button
                  onClick={() =>
                    copyToClipboard("khushi.bhardwaj1401@gmail.com", "hero-email")
                  }
                  className="px-4 py-2.5 rounded-xl bg-white border border-[#e2d8cb] text-sm font-mono text-[#555b68] hover:bg-[#f7efe4] flex items-center gap-2 transition-all shadow-sm"
                >
                  {copiedKey === "hero-email" ? (
                    <Check className="w-4 h-4 text-[#059669]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  {copiedKey === "hero-email" ? "Copied Email!" : "Copy Email"}
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="relative group">
                <div className="w-60 sm:w-64 aspect-[3/4] rounded-2xl p-1.5 bg-gradient-to-tr from-[#f59e0b] via-[#fbbf24] to-[#f4ece1] shadow-lg">
                  <div className="w-full h-full rounded-[14px] overflow-hidden bg-white">
                    <img
                      src={profilePhotoUrl}
                      alt="Khushi Bhardwaj"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="p-6 sm:p-7 rounded-2xl bg-white border border-[#e8dfd3] shadow-sm">
          <h2 className="text-xs font-mono font-bold tracking-wider text-[#92400e] uppercase mb-4 flex items-center gap-2">
            <Cpu className="w-4 h-4" /> Core Technical Stack
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div>
              <p className="font-bold text-[#1f2329] mb-1.5">AI & Agent Systems</p>
              <p className="text-xs text-[#595f6c] leading-relaxed font-mono">
                LangChain, Agentic Workflows, Prompt Engineering, Gemini API, GPT-4, Vector Databases, API Orchestration.
              </p>
            </div>
            <div>
              <p className="font-bold text-[#1f2329] mb-1.5">Languages & Systems</p>
              <p className="text-xs text-[#595f6c] leading-relaxed font-mono">
                Python, Java, C++, SQL, ExecuTorch (Edge AI), REST APIs, Webhooks.
              </p>
            </div>
            <div>
              <p className="font-bold text-[#1f2329] mb-1.5">Tools & Foundation</p>
              <p className="text-xs text-[#595f6c] leading-relaxed font-mono">
                Data Structures & Algorithms (DSA), System Design Fundamentals, Git, GitHub, Android Studio, Site24x7.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#eae1d5] pb-3">
            <h2 className="text-xl font-extrabold text-[#1a1d24] flex items-center gap-2.5">
              <FileText className="w-5 h-5 text-[#b45309]" /> Professional Experience
            </h2>
            <span className="text-xs font-mono text-[#787f8d]">
              Verified Industry Work
            </span>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#e8dfd3] shadow-sm relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="text-lg font-bold text-[#181a20]">
                    AI Intern (AI Department)
                  </h3>
                  <span className="px-2 py-0.5 text-[11px] font-mono rounded bg-[#fef3c7] text-[#92400e] border border-[#fde68a]">
                    Verified
                  </span>
                </div>
                <p className="text-sm font-semibold text-[#b45309] mt-0.5">
                  WebBee eSolutions Private Limited • Noida, India
                </p>
              </div>

              <div className="flex sm:flex-col sm:items-end justify-between gap-2">
                <span className="text-xs font-mono text-[#5b616e] bg-[#faf6f0] px-2.5 py-1 rounded-md border border-[#eaddcb]">
                  24 June 2026 – 24 July 2026
                </span>
                <button
                  onClick={() => setShowLetterModal(true)}
                  className="text-xs font-semibold text-[#b45309] hover:text-[#78350f] flex items-center gap-1 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" /> View Official Letter
                </button>
              </div>
            </div>

            <ul className="space-y-2.5 text-sm text-[#4b515d] leading-relaxed list-disc list-inside">
              <li>
                <strong className="text-[#1e2128]">Voice AI System Prompts:</strong> Structured and fine-tuned systemic system prompts for autonomous AI interviewing agents, standardizing conversational flow and evaluation rubrics.
              </li>
              <li>
                <strong className="text-[#1e2128]">Hiring Funnel Dashboard:</strong> Built an analytics tracking dashboard to monitor stages in the candidate pipeline, surfacing latency and resolving candidate drop-off bottlenecks.
              </li>
              <li>
                <strong className="text-[#1e2128]">Network Telemetry Automation:</strong> Integrated Site24x7 with office router hardware to continuously monitor internet uptime and bandwidth, deploying an automated real-time notification alert pipeline.
              </li>
            </ul>

            <div className="mt-5 pt-4 border-t border-[#f0e8dc] flex items-center justify-between">
              <span className="text-xs font-mono text-[#666d7b]">
                Document Reference: Employee ID #W301
              </span>
              <button
                onClick={() => setShowLetterModal(true)}
                className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-[#faf5ed] border border-[#e5dcce] text-[#78350f] hover:bg-[#f3eadc] flex items-center gap-1.5 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-[#b45309]" /> Inspect Experience Letter
              </button>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#eae1d5] pb-3">
            <div>
              <h2 className="text-xl font-extrabold text-[#1a1d24] flex items-center gap-2.5">
                <Code className="w-5 h-5 text-[#b45309]" /> Featured Builds & Systems
              </h2>
              <p className="text-xs text-[#717784] mt-0.5">
                Clean, autonomous solutions built with explicit constraints and production reliability.
              </p>
            </div>

            <div className="flex items-center gap-1.5 bg-[#f4ece1] p-1 rounded-xl">
              {[
                { id: "all", label: "All Builds" },
                { id: "agents", label: "AI Agents" },
                { id: "systems", label: "Edge & Vision" },
                { id: "fullstack", label: "Full-Stack" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${
                    activeTab === tab.id
                      ? "bg-white text-[#1e2128] shadow-sm"
                      : "text-[#6b7280] hover:text-[#1e2128]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="p-5 rounded-2xl bg-white border border-[#e8dfd3] shadow-sm hover:border-[#d97706]/40 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#fef3c7] text-[#92400e] border border-[#fde68a]">
                      {project.badge}
                    </span>
                    <button
                      onClick={() => setSelectedTechProject(project)}
                      className="text-xs font-mono text-[#b45309] hover:text-[#78350f] flex items-center gap-0.5 opacity-90 hover:opacity-100"
                    >
                      Inspect <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <h3 className="text-base font-bold text-[#181a20]">
                    {project.title}
                  </h3>

                  <p className="text-xs text-[#555b68] leading-relaxed">
                    {project.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#f4ecdf]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#f7f2ea] text-[#5c6370]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#eae1d5] pb-3">
            <div>
              <h2 className="text-xl font-extrabold text-[#1a1d24] flex items-center gap-2.5">
                <Users className="w-5 h-5 text-[#b45309]" /> Extracurriculars & Leadership
              </h2>
              <p className="text-xs text-[#717784] mt-0.5">
                Effective public speaking, organizational management, and social impact.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-white border border-[#e8dfd3] shadow-sm space-y-2.5">
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#ecfdf5] text-[#047857] border border-[#a7f3d0]">
                Elected Leadership
              </span>
              <h3 className="text-base font-bold text-[#1e2128]">
                General Secretary • JYC
              </h3>
              <p className="text-xs text-[#555b68] leading-relaxed">
                Elected to oversee the entire campus student council across 10 hubs, driving cultural festivals, annual budget planning, and administration liaison.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#e8dfd3] shadow-sm space-y-2.5">
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#fef3c7] text-[#92400e] border border-[#fde68a]">
                Community Outreach
              </span>
              <h3 className="text-base font-bold text-[#1e2128]">
                Project Udaan • Samvedna
              </h3>
              <p className="text-xs text-[#555b68] leading-relaxed">
                Governed outreach programs in primary schools around Anoopshahr as Social Services Hub Secretary, managing volunteer clinics that directly inspired building the Social Audit mobile app.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#e8dfd3] shadow-sm space-y-2.5">
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#f4ece1] text-[#78350f] border border-[#e2d4c0]">
                Public Speaking & Mentorship
              </span>
              <h3 className="text-base font-bold text-[#1e2128]">
                Literary Hub & Code Aarambh
              </h3>
              <p className="text-xs text-[#555b68] leading-relaxed">
                Anchored campus fest events and moderated debate symposia as Literary Hub Joint Secretary, while conducting hands-on programming bootcamps for junior students.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#eae1d5] pb-3">
            <div>
              <h2 className="text-xl font-extrabold text-[#1a1d24] flex items-center gap-2.5">
                <Award className="w-5 h-5 text-[#b45309]" /> Hackathons & Recognitions
              </h2>
              <p className="text-xs text-[#717784] mt-0.5">
                Competitive engineering sprints, national Olympiad ranks, and sports honors.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {hackathons.map((h, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-white border border-[#e8dfd3] shadow-sm space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-[#b45309]">
                    {h.result}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#1e2128]">{h.event}</h3>
                <p className="text-xs text-[#616877] leading-relaxed">
                  {h.highlight}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="border-b border-[#eae1d5] pb-3">
            <h2 className="text-xl font-extrabold text-[#1a1d24] flex items-center gap-2.5">
              <BookOpen className="w-5 h-5 text-[#b45309]" /> Academic Background
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="p-5 rounded-2xl bg-white border border-[#e8dfd3] shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#047857] px-2 py-0.5 rounded bg-[#ecfdf5] border border-[#a7f3d0]">
                  CGPA: 9.0
                </span>
                <span className="text-xs font-mono text-[#787f8d]">2024 – 2028</span>
              </div>
              <h3 className="text-base font-bold text-[#1e2128]">
                B.Tech in Computer Science and Engineering
              </h3>
              <p className="text-xs text-[#555b68]">
                Jaypee University Anoopshahr • Uttar Pradesh, India
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#e8dfd3] shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#b45309] px-2 py-0.5 rounded bg-[#fef3c7] border border-[#fde68a]">
                  CBSE Boards
                </span>
                <span className="text-xs font-mono text-[#787f8d]">Delhi, India</span>
              </div>
              <h3 className="text-base font-bold text-[#1e2128]">Vivekanand School</h3>
              <p className="text-xs text-[#555b68]">
                Class XII: 87% • Class X: 89%
              </p>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="p-7 sm:p-9 rounded-3xl bg-gradient-to-br from-white to-[#fbf7f0] border border-[#e5dcd0] shadow-md space-y-6"
        >
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-black text-[#17191e]">
              Let's build reliable software together.
            </h2>
            <p className="text-sm text-[#555b68] leading-relaxed">
              Open to Software Engineering roles, AI Agent systems development, and engineering collaborations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-white border border-[#ebdcc9] shadow-sm flex flex-col justify-between space-y-3">
              <div>
                <p className="text-[11px] font-mono text-[#8a919e] uppercase">
                  Direct Email
                </p>
                <p className="text-xs font-bold text-[#1e2128] font-mono truncate mt-0.5">
                  khushi.bhardwaj1401@gmail.com
                </p>
              </div>
              <button
                onClick={() =>
                  copyToClipboard("khushi.bhardwaj1401@gmail.com", "contact-email")
                }
                className="w-full py-1.5 text-xs font-semibold rounded-lg bg-[#faf5ed] text-[#92400e] hover:bg-[#f3eadc] flex items-center justify-center gap-1.5 transition-colors"
              >
                {copiedKey === "contact-email" ? (
                  <Check className="w-3.5 h-3.5 text-[#059669]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copiedKey === "contact-email" ? "Copied" : "Copy Email"}
              </button>
            </div>

            <div className="p-4 rounded-xl bg-white border border-[#ebdcc9] shadow-sm flex flex-col justify-between space-y-3">
              <div>
                <p className="text-[11px] font-mono text-[#8a919e] uppercase">
                  Phone
                </p>
                <p className="text-xs font-bold text-[#1e2128] font-mono mt-0.5">
                  +91 8766249935
                </p>
              </div>
              <button
                onClick={() => copyToClipboard("+918766249935", "contact-phone")}
                className="w-full py-1.5 text-xs font-semibold rounded-lg bg-[#faf5ed] text-[#92400e] hover:bg-[#f3eadc] flex items-center justify-center gap-1.5 transition-colors"
              >
                {copiedKey === "contact-phone" ? (
                  <Check className="w-3.5 h-3.5 text-[#059669]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copiedKey === "contact-phone" ? "Copied" : "Copy Phone"}
              </button>
            </div>

            <div className="p-4 rounded-xl bg-white border border-[#ebdcc9] shadow-sm flex flex-col justify-between space-y-3">
              <div>
                <p className="text-[11px] font-mono text-[#8a919e] uppercase">
                  Professional Network
                </p>
                <p className="text-xs font-bold text-[#1e2128] truncate mt-0.5">
                  linkedin.com/in/khushi-bhardwaj-907673322
                </p>
              </div>
              <a
                href="https://linkedin.com/in/khushi-bhardwaj-907673322"
                target="_blank"
                rel="noreferrer"
                className="w-full py-1.5 text-xs font-semibold rounded-lg bg-[#faf5ed] text-[#0284c7] hover:bg-[#f3eadc] flex items-center justify-center gap-1.5 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" /> View Profile
              </a>
            </div>
          </div>
        </section>

        <footer className="pt-6 pb-12 border-t border-[#ede5d8] flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#818896] gap-3">
          <p>© 2026 Khushi Bhardwaj • Handcrafted with React & Tailwind</p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Khushi-22bh"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#1e2128] transition-colors"
            >
              GitHub
            </a>
            <span>•</span>
            <a
              href="https://linkedin.com/in/khushi-bhardwaj-907673322"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#1e2128] transition-colors"
            >
              LinkedIn
            </a>
            <span>•</span>
            <a
              href="mailto:khushi.bhardwaj1401@gmail.com"
              className="hover:text-[#1e2128] transition-colors"
            >
              Email
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
