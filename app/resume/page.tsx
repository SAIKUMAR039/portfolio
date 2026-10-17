"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { 
  ArrowLeft, 
  Download, 
  Copy, 
  Check, 
  ExternalLink, 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  Github, 
  Linkedin,
  Loader2,
  Award,
  CheckCircle2,
  ZoomIn,
  ZoomOut,
  RotateCcw
} from "lucide-react";
import { toast } from "sonner";

export default function ResumePage() {
  const resumeRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [scale, setScale] = useState(1);
  const [autoScale, setAutoScale] = useState(1);
  const [userZoom, setUserZoom] = useState<number | null>(null);

  // Responsive scale computation for mobile/tablets
  useEffect(() => {
    const computeScale = () => {
      if (typeof window !== "undefined") {
        const padding = window.innerWidth < 640 ? 20 : 64;
        const availableWidth = window.innerWidth - padding;
        const computed = availableWidth < 794 ? Math.max(0.38, availableWidth / 820) : 1;
        setAutoScale(computed);
        if (userZoom === null) {
          setScale(computed);
        }
      }
    };

    computeScale();
    window.addEventListener("resize", computeScale);
    return () => window.removeEventListener("resize", computeScale);
  }, [userZoom]);

  const handleZoomIn = () => {
    const next = Math.min(1.4, Number((scale + 0.1).toFixed(2)));
    setUserZoom(next);
    setScale(next);
  };

  const handleZoomOut = () => {
    const next = Math.max(0.4, Number((scale - 0.1).toFixed(2)));
    setUserZoom(next);
    setScale(next);
  };

  const handleResetZoom = () => {
    setUserZoom(null);
    setScale(autoScale);
  };

  // Direct 1-Click PDF Download without opening any dialog box (Exact 1-Page A4)
  const handleSavePDF = async () => {
    if (!resumeRef.current) return;
    setIsExporting(true);
    toast.loading("Generating 1-Page A4 PDF...", { id: "pdf-toast" });

    try {
      const html2canvas = (await import("html2canvas")).default;
      const { jsPDF } = await import("jspdf");

      const element = resumeRef.current;

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
        windowWidth: 794,
        onclone: (clonedDoc) => {
          const clonedElement = clonedDoc.getElementById("resume-sheet");
          if (clonedElement) {
            clonedElement.style.transform = "none";
            clonedElement.style.margin = "0";
          }
        },
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.98);
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        compress: true,
      });

      // A4 exact dimensions: 210mm x 297mm - guaranteed single page
      pdf.addImage(imgData, "JPEG", 0, 0, 210, 297, undefined, "FAST");
      pdf.save("Sai_Kumar_Thota_Resume.pdf");

      toast.success("Resume downloaded as 1-Page A4 PDF!", { id: "pdf-toast" });
    } catch (error) {
      console.error("PDF generation error:", error);
      toast.error("Failed to generate PDF. Please try again.", { id: "pdf-toast" });
    } finally {
      setIsExporting(false);
    }
  };

  // Copy clean plain text for automated job portals
  const handleCopyPlainText = () => {
    const plainTextATS = `SAI KUMAR THOTA
Software Engineer | Full Stack & Practical AI Systems
Hyderabad, India | +91 90590 81173 | saikumarthota2004@gmail.com
LinkedIn: linkedin.com/in/sai-kumar-thota | GitHub: github.com/SAIKUMAR039 | Portfolio: saikumarthota.site

PROFESSIONAL SUMMARY
Results-driven Software Engineer with hands-on production experience in developing full-stack web applications, asynchronous REST APIs, and applied AI systems. Proficient in Python, React.js, TypeScript, Node.js, and relational database architecture. Recognized as a National Finalist in Tata Technologies InnoVent 2026. Adept at agile collaboration, debugging, and building high-performance, scalable software.

TECHNICAL SKILLS
• Programming Languages: Python, TypeScript, JavaScript (ES6+), SQL, Java, HTML5, CSS3
• Frontend Development: React.js, Next.js, Tailwind CSS, Framer Motion, Redux / Context API
• Backend & APIs: FastAPI, Node.js, Express.js, RESTful APIs, Django, Microservices
• Databases & Cloud: PostgreSQL, MySQL, Supabase, MongoDB, AWS (EC2, S3, VPC), Oracle Cloud (OCI)
• Developer Tools & Practices: Git, GitHub, Docker basics, Linux, Postman, Agile/Scrum, OOP, System Debugging

PROFESSIONAL EXPERIENCE
Web Developer Intern | VisionFame Pvt. Ltd. | Hyderabad, India
Jan 2025 – Sep 2025
• Engineered full-stack web application features and asynchronous RESTful backend endpoints using JavaScript, React.js, Node.js, and relational SQL databases.
• Participated in end-to-end SDLC across feature requirement analysis, system architecture, API testing, debugging, and production deployments.
• Investigated critical application defects and resolved UI latency bottlenecks, improving platform responsiveness and cross-browser reliability.
• Collaborated with senior engineers in an Agile sprint environment, conducting daily standups, code reviews, and structured bug resolution.

FEATURED SOFTWARE ENGINEERING PROJECTS
AI Resume Screening System | FastAPI, Python, spaCy, React.js, PostgreSQL
• Architected an NLP-driven resume screening and ranking pipeline that extracts candidate competencies and computes weighted semantic relevance against job descriptions using spaCy.
• Implemented high-throughput asynchronous FastAPI endpoints and structured PostgreSQL storage, reducing manual candidate review turnaround from hours to sub-seconds.

WhatsApp Appointment Booking System | Next.js, React.js, TypeScript, Tailwind CSS
• Developed a lightweight, mobile-responsive web scheduling interface with conflict-free slot detection logic and instant automated WhatsApp confirmation messaging payloads.
• Eliminated third-party mobile app download requirements, reducing client scheduling friction and drop-off rates for small service businesses.

Nerdy AI Studio | React.js, TypeScript, Supabase, Gemini API, Stripe
• Built an interactive developer workbench offering prompt-tuned AI workflows for code explanation, syntax debugging, and automated technical documentation drafting.
• Integrated Supabase authentication with Row-Level Security (RLS) policies, persistent session histories, and Stripe payment processing.

EDUCATION
SR University | Bachelor of Technology (B.Tech) in Computer Science & Engineering | Telangana, India
2022 – 2026 (Graduation: June 2026) | CGPA: 7.2 / 10
Relevant Coursework: Data Structures & Algorithms, Database Management Systems (DBMS), Operating Systems, Object-Oriented Programming (OOP), Computer Networks.

HONORS & VERIFIED CERTIFICATIONS
• Tata Technologies InnoVent 2026 — National Finalist (Selected nationwide for engineering innovation and technical feasibility)
• AWS Academy Graduate — Cloud Architecting (Amazon Web Services certified curriculum in cloud architecture & VPC design)
• Oracle Cloud Infrastructure (OCI) Administration — Certified (OCI compute, storage, networking, and cloud security)
• AWS Cloud Foundations & ServiceNow Developer Virtual Internship (Enterprise cloud services and workflow automation)
`;

    navigator.clipboard.writeText(plainTextATS);
    setCopiedText(true);
    toast.success("Text copied to clipboard!");
    setTimeout(() => setCopiedText(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#07080b] text-zinc-100 flex flex-col font-sans selection:bg-blue-600/30 selection:text-white">
      {/* Precision Print Styles ensuring absolute 1-Page A4 output */}
      <style jsx global>{`
        .cv-paper {
          background-color: #ffffff !important;
          color: #0f172a !important;
        }
        .cv-text-950 { color: #020617 !important; }
        .cv-text-900 { color: #0f172a !important; }
        .cv-text-800 { color: #1e293b !important; }
        .cv-text-700 { color: #334155 !important; }
        .cv-text-600 { color: #475569 !important; }
        .cv-text-500 { color: #64748b !important; }
        .cv-text-blue { color: #1d4ed8 !important; }
        .cv-border-slate { border-color: #e2e8f0 !important; }
        .cv-border-dark { border-color: #cbd5e1 !important; }
        .cv-bg-slate-50 { background-color: #f8fafc !important; }
        .cv-bg-blue-50 { background-color: #eff6ff !important; }

        @media print {
          @page {
            size: A4 portrait;
            margin: 0mm !important;
          }
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
            color: #0f172a !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            width: 210mm !important;
            height: 297mm !important;
          }
          .no-print {
            display: none !important;
          }
          .cv-print-target {
            width: 210mm !important;
            height: 297mm !important;
            max-height: 297mm !important;
            min-height: 297mm !important;
            margin: 0 auto !important;
            padding: 7mm 11mm !important;
            box-shadow: none !important;
            border: none !important;
            border-radius: 0 !important;
            background: #ffffff !important;
            color: #0f172a !important;
            overflow: hidden !important;
            page-break-after: avoid !important;
            page-break-before: avoid !important;
            page-break-inside: avoid !important;
            transform: none !important;
            box-sizing: border-box !important;
          }
        }
      `}</style>

      {/* Studio Header (ATS removed as requested) */}
      <header className="no-print sticky top-0 z-50 bg-[#090a0f]/90 backdrop-blur-xl border-b border-white/[0.08] px-4 sm:px-8 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          
          {/* Left: Back Link */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900/90 border border-white/10 hover:border-white/25 transition-all shadow-sm"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              <span>Back to Portfolio</span>
            </Link>
          </div>

          {/* Center: Live Zoom Controller */}
          <div className="hidden md:flex items-center gap-1 bg-zinc-900/80 border border-white/10 px-2 py-1 rounded-full text-xs text-zinc-300">
            <button
              onClick={handleZoomOut}
              className="p-1 hover:text-white hover:bg-zinc-800 rounded-full transition-colors"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 font-mono text-[11px] text-zinc-400 min-w-[42px] text-center">
              {Math.round(scale * 100)}%
            </span>
            <button
              onClick={handleZoomIn}
              className="p-1 hover:text-white hover:bg-zinc-800 rounded-full transition-colors"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            {userZoom !== null && (
              <button
                onClick={handleResetZoom}
                className="ml-1 p-1 hover:text-white hover:bg-zinc-800 rounded-full transition-colors text-zinc-400"
                title="Reset Fit"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            {/* Copy Plain Text button */}
            <button
              onClick={handleCopyPlainText}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900/90 border border-white/10 hover:border-white/20 transition-all flex items-center gap-1.5"
              title="Copy plain-text format"
            >
              {copiedText ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-semibold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Copy Plain Text</span>
                </>
              )}
            </button>

            {/* Direct Save as PDF (A4) - Directly saves PDF, no dialogue box */}
            <button
              onClick={handleSavePDF}
              disabled={isExporting}
              className="px-4 py-1.5 rounded-full text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-md shadow-blue-600/20 flex items-center gap-1.5 disabled:opacity-60 cursor-pointer"
            >
              {isExporting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Saving PDF...</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>Save as PDF (A4)</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Studio Workspace Canvas */}
      <main className="flex-1 flex flex-col items-center justify-start py-6 sm:py-8 px-2 sm:px-4 overflow-x-auto relative">
        
        {/* Subtle Architectural Grid & Glow Backdrop */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

        {/* Scaled Viewport Container */}
        <div
          style={{
            width: scale < 1 ? `${794 * scale}px` : "auto",
            height: scale < 1 ? `${1122 * scale}px` : "auto",
          }}
          className="relative flex justify-center z-10 transition-all duration-200"
        >
          {/* THE RESUME A4 SHEET (Fixed 794px × 1122px) */}
          <div
            ref={resumeRef}
            id="resume-sheet"
            style={{
              transform: scale < 1 ? `scale(${scale})` : "none",
              transformOrigin: "top center",
            }}
            className="cv-paper cv-print-target w-[794px] h-[1122px] max-h-[1122px] min-h-[1122px] bg-white text-slate-900 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] rounded-sm p-[24px_34px] flex flex-col justify-between box-border overflow-hidden select-text border border-slate-200"
          >
            {/* ============================================================ */}
            {/* HEADER: EXECUTIVE SDE IDENTITY                               */}
            {/* ============================================================ */}
            <header className="border-b border-slate-300 pb-2.5">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="cv-text-950 text-[26px] font-black tracking-tight leading-none uppercase">
                    Sai Kumar Thota
                  </h1>
                  <p className="cv-text-blue text-[13px] font-bold tracking-wide mt-1">
                    Software Engineer <span className="cv-text-600 font-normal">|</span> Full Stack &amp; Practical AI Systems
                  </p>
                </div>
                
                {/* Status chip */}
                <div className="text-right">
                  <span className="inline-flex items-center gap-1.5 cv-bg-slate-50 border cv-border-dark cv-text-800 text-[10px] font-mono font-semibold px-2.5 py-1 rounded">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Available for SDE Roles
                  </span>
                </div>
              </div>

              {/* Contact Information Strip */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] cv-text-700 mt-2 font-medium">
                <span className="inline-flex items-center gap-1 cv-text-800">
                  <MapPin className="w-3 h-3 cv-text-500" />
                  <span>Hyderabad, India</span>
                </span>
                <span className="cv-text-500">•</span>
                <span className="inline-flex items-center gap-1 cv-text-800">
                  <Phone className="w-3 h-3 cv-text-500" />
                  <span>+91 90590 81173</span>
                </span>
                <span className="cv-text-500">•</span>
                <a 
                  href="mailto:saikumarthota2004@gmail.com" 
                  className="inline-flex items-center gap-1 cv-text-800 hover:text-blue-700 font-semibold"
                >
                  <Mail className="w-3 h-3 cv-text-500" />
                  <span>saikumarthota2004@gmail.com</span>
                </a>
                <span className="cv-text-500">•</span>
                <a 
                  href="https://linkedin.com/in/sai-kumar-thota-101764252" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="inline-flex items-center gap-1 cv-text-blue hover:underline font-semibold"
                >
                  <Linkedin className="w-3 h-3 cv-text-blue" />
                  <span>linkedin.com/in/sai-kumar-thota</span>
                </a>
                <span className="cv-text-500">•</span>
                <a 
                  href="https://github.com/SAIKUMAR039" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="inline-flex items-center gap-1 cv-text-800 hover:text-blue-700 font-semibold"
                >
                  <Github className="w-3 h-3 cv-text-700" />
                  <span>github.com/SAIKUMAR039</span>
                </a>
                <span className="cv-text-500">•</span>
                <a 
                  href="https://saikumarthota.site" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="inline-flex items-center gap-1 cv-text-blue hover:underline font-semibold"
                >
                  <Globe className="w-3 h-3 cv-text-blue" />
                  <span>saikumarthota.site</span>
                </a>
              </div>
            </header>

            {/* ============================================================ */}
            {/* SECTION 1: PROFESSIONAL SUMMARY                              */}
            {/* ============================================================ */}
            <section className="pt-2">
              <div className="flex items-center gap-2 border-b-2 border-slate-900 pb-0.5 mb-1.5">
                <h2 className="cv-text-950 text-[11px] font-black tracking-wider uppercase">
                  Professional Summary
                </h2>
              </div>
              <p className="cv-text-800 text-[10.5px] leading-[1.48] text-justify">
                Software Engineer with proven experience designing and delivering full-stack web applications, asynchronous REST APIs, and applied AI systems. Proficient in <strong className="cv-text-950 font-bold">Python, React.js, TypeScript, Node.js, FastAPI</strong>, and relational database modeling with PostgreSQL and SQL. Recognized as a <strong className="cv-text-950 font-bold">National Finalist in Tata Technologies InnoVent 2026</strong>. Strong foundation in data structures, algorithms, debugging, and Agile engineering practices with a consistent record of shipping robust, production-facing features.
              </p>
            </section>

            {/* ============================================================ */}
            {/* SECTION 2: TECHNICAL SKILLS                                  */}
            {/* ============================================================ */}
            <section className="pt-1.5">
              <div className="flex items-center gap-2 border-b-2 border-slate-900 pb-0.5 mb-1.5">
                <h2 className="cv-text-950 text-[11px] font-black tracking-wider uppercase">
                  Technical Skills
                </h2>
              </div>
              <div className="flex flex-col gap-1 text-[10.5px] cv-text-800 leading-snug">
                <div className="flex">
                  <span className="cv-text-950 font-bold w-[145px] shrink-0">Programming Languages:</span>
                  <span className="cv-text-800">Python, TypeScript, JavaScript (ES6+), SQL, Java, HTML5, CSS3</span>
                </div>
                <div className="flex">
                  <span className="cv-text-950 font-bold w-[145px] shrink-0">Frontend Development:</span>
                  <span className="cv-text-800">React.js, Next.js, Tailwind CSS, Framer Motion, Redux / Context API, Responsive Design</span>
                </div>
                <div className="flex">
                  <span className="cv-text-950 font-bold w-[145px] shrink-0">Backend &amp; APIs:</span>
                  <span className="cv-text-800">FastAPI, Node.js, Express.js, RESTful APIs, Django, Microservices Architecture</span>
                </div>
                <div className="flex">
                  <span className="cv-text-950 font-bold w-[145px] shrink-0">Databases &amp; Cloud:</span>
                  <span className="cv-text-800">PostgreSQL, MySQL, Supabase, MongoDB, AWS (EC2, S3, VPC), Oracle Cloud (OCI)</span>
                </div>
                <div className="flex">
                  <span className="cv-text-950 font-bold w-[145px] shrink-0">Tools &amp; Practices:</span>
                  <span className="cv-text-800">Git, GitHub, Docker basics, Linux, Postman, Agile/Scrum, OOP, System Debugging</span>
                </div>
              </div>
            </section>

            {/* ============================================================ */}
            {/* SECTION 3: WORK EXPERIENCE                                   */}
            {/* ============================================================ */}
            <section className="pt-1.5">
              <div className="flex items-center gap-2 border-b-2 border-slate-900 pb-0.5 mb-1.5">
                <h2 className="cv-text-950 text-[11px] font-black tracking-wider uppercase">
                  Work Experience
                </h2>
              </div>
              <div className="space-y-1">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="cv-text-950 text-[11.5px] font-extrabold">Web Developer Intern</span>
                    <span className="cv-text-500 mx-1.5 font-normal">|</span>
                    <span className="cv-text-blue text-[11.5px] font-bold">VisionFame Pvt. Ltd.</span>
                  </div>
                  <div className="cv-text-600 text-[10px] font-semibold text-right">
                    <span>Jan 2025 – Sep 2025</span>
                    <span className="cv-text-500 mx-1">•</span>
                    <span>Hyderabad, India</span>
                  </div>
                </div>
                <ul className="list-disc ml-4 space-y-0.5 text-[10px] cv-text-800 leading-[1.42]">
                  <li>
                    Engineered production-facing web applications and backend REST APIs using <strong className="cv-text-950 font-bold">JavaScript, React.js, Node.js</strong>, and relational SQL databases.
                  </li>
                  <li>
                    Participated across the full SDLC lifecycle: requirements breakdown, schema design, API endpoint testing, debugging, and feature deployment.
                  </li>
                  <li>
                    Investigated and resolved application bottlenecks and UI latency issues, significantly enhancing system stability, responsiveness, and cross-browser reliability.
                  </li>
                  <li>
                    Collaborated closely with senior software engineers in an Agile sprint framework, participating in daily standups, code reviews, and structured bug tracking.
                  </li>
                </ul>
              </div>
            </section>

            {/* ============================================================ */}
            {/* SECTION 4: FEATURED PROJECTS                                 */}
            {/* ============================================================ */}
            <section className="pt-1.5">
              <div className="flex items-center gap-2 border-b-2 border-slate-900 pb-0.5 mb-1.5">
                <h2 className="cv-text-950 text-[11px] font-black tracking-wider uppercase">
                  Featured Software Engineering Projects
                </h2>
              </div>
              <div className="space-y-1.5">
                {/* Project 1 */}
                <div>
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="cv-text-950 text-[11px] font-bold">AI Resume Screening System</span>
                      <span className="cv-text-500 mx-1.5">|</span>
                      <span className="text-[10px] font-mono cv-text-600 font-medium">FastAPI, Python, spaCy, React.js, PostgreSQL</span>
                    </div>
                    <a 
                      href="https://ai-resume-screening-plum.vercel.app/" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="cv-text-blue text-[9.5px] font-bold hover:underline inline-flex items-center gap-0.5"
                    >
                      <span>Live App</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                  <ul className="list-disc ml-4 mt-0.5 space-y-0.5 text-[10px] cv-text-800 leading-[1.4]">
                    <li>
                      Architected an NLP-driven resume screening and ranking pipeline that extracts candidate competencies and computes weighted semantic relevance against job descriptions using spaCy.
                    </li>
                    <li>
                      Implemented high-throughput asynchronous FastAPI endpoints and structured PostgreSQL storage, reducing manual candidate review turnaround from hours to sub-seconds.
                    </li>
                  </ul>
                </div>

                {/* Project 2 */}
                <div>
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="cv-text-950 text-[11px] font-bold">WhatsApp Appointment Booking System</span>
                      <span className="cv-text-500 mx-1.5">|</span>
                      <span className="text-[10px] font-mono cv-text-600 font-medium">Next.js, React.js, TypeScript, Tailwind CSS</span>
                    </div>
                    <a 
                      href="https://whats-app-appointment.vercel.app/" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="cv-text-blue text-[9.5px] font-bold hover:underline inline-flex items-center gap-0.5"
                    >
                      <span>Live App</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                  <ul className="list-disc ml-4 mt-0.5 space-y-0.5 text-[10px] cv-text-800 leading-[1.4]">
                    <li>
                      Developed a lightweight, mobile-responsive web scheduling interface with conflict-free slot detection logic and instant automated WhatsApp confirmation messaging payloads.
                    </li>
                    <li>
                      Eliminated third-party mobile app download requirements, reducing client scheduling friction and drop-off rates for small service businesses.
                    </li>
                  </ul>
                </div>

                {/* Project 3 */}
                <div>
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="cv-text-950 text-[11px] font-bold">Nerdy AI Studio</span>
                      <span className="cv-text-500 mx-1.5">|</span>
                      <span className="text-[10px] font-mono cv-text-600 font-medium">React.js, TypeScript, Supabase, Gemini API, Stripe</span>
                    </div>
                    <a 
                      href="https://nerdyn.saikumarthota.live/" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="cv-text-blue text-[9.5px] font-bold hover:underline inline-flex items-center gap-0.5"
                    >
                      <span>Live App</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                  <ul className="list-disc ml-4 mt-0.5 space-y-0.5 text-[10px] cv-text-800 leading-[1.4]">
                    <li>
                      Built an interactive developer workbench offering prompt-tuned AI workflows for code explanation, syntax debugging, and automated technical documentation drafting.
                    </li>
                    <li>
                      Integrated Supabase authentication with Row-Level Security (RLS) policies, persistent session histories, and Stripe payment processing.
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* ============================================================ */}
            {/* SECTION 5: EDUCATION                                         */}
            {/* ============================================================ */}
            <section className="pt-1.5">
              <div className="flex items-center gap-2 border-b-2 border-slate-900 pb-0.5 mb-1.5">
                <h2 className="cv-text-950 text-[11px] font-black tracking-wider uppercase">
                  Education
                </h2>
              </div>
              <div className="flex items-baseline justify-between text-[10.5px]">
                <div>
                  <span className="cv-text-950 font-bold">Bachelor of Technology (B.Tech) in Computer Science &amp; Engineering</span>
                  <div className="text-[10px] cv-text-800 mt-0.5">
                    <span className="font-semibold cv-text-950">SR University</span>
                    <span className="cv-text-500 mx-1.5">|</span>
                    <span>CGPA: <strong className="cv-text-950 font-black">7.2 / 10</strong></span>
                    <span className="cv-text-500 mx-1.5">|</span>
                    <span className="cv-text-700">Coursework: Data Structures, Algorithms, DBMS, Operating Systems, OOP</span>
                  </div>
                </div>
                <div className="cv-text-600 text-[10px] font-semibold text-right whitespace-nowrap ml-2">
                  <span>2022 – 2026 (Graduation: June 2026)</span>
                  <div className="cv-text-500 text-[9.5px]">Telangana, India</div>
                </div>
              </div>
            </section>

            {/* ============================================================ */}
            {/* SECTION 6: HONORS & VERIFIED CERTIFICATIONS                  */}
            {/* ============================================================ */}
            <section className="pt-1.5 pb-2">
              <div className="flex items-center gap-2 border-b-2 border-slate-900 pb-0.5 mb-1.5">
                <h2 className="cv-text-950 text-[11px] font-black tracking-wider uppercase">
                  Honors &amp; Verified Certifications
                </h2>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[10px] cv-text-800">
                <div className="flex items-start gap-1.5">
                  <Award className="w-3 h-3 text-blue-600 shrink-0 mt-0.5" />
                  <span>
                    <strong className="cv-text-950 font-bold">National Finalist — Tata Technologies InnoVent (2026):</strong> Selected nationwide for engineering innovation and technical feasibility.
                  </span>
                </div>
                <div className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong className="cv-text-950 font-bold">AWS Academy Graduate — Cloud Architecting:</strong> Amazon Web Services certified curriculum in cloud architecture &amp; VPC design.
                  </span>
                </div>
                <div className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong className="cv-text-950 font-bold">Oracle Cloud Infrastructure (OCI) Administration:</strong> Certified in OCI compute, storage, networking, and cloud security.
                  </span>
                </div>
                <div className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong className="cv-text-950 font-bold">AWS Cloud Foundations &amp; ServiceNow Developer:</strong> Completed certified programs in cloud services and enterprise workflow automation.
                  </span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
