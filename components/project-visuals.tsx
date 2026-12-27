"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface VisualProps {
  mode?: "card" | "showcase";
  className?: string;
}

/* =========================================================================
 * 01. AI RESUME SCREENING — Live Monochrome NLP Parser & Ranker
 * ========================================================================= */
export function ResumeScreeningVisual({ mode = "card", className = "" }: VisualProps) {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const candidates = [
    { id: "C-01", role: "Backend / Python", score: 94, match: "spaCy · FastAPI · SQL" },
    { id: "C-02", role: "Full-Stack Eng", score: 86, match: "React · Node · PG" },
    { id: "C-03", role: "Data Systems", score: 78, match: "Python · REST · AWS" },
  ];

  const tokens = ["Python", "FastAPI", "PostgreSQL", "spaCy", "React.js", "REST APIs"];

  useEffect(() => {
    if (prefersReduced) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % candidates.length);
    }, 2200);
    return () => clearInterval(id);
  }, [prefersReduced, candidates.length]);

  const isShowcase = mode === "showcase";

  return (
    <div
      className={`relative w-full h-full bg-[#090909] text-[#F4F4F2] overflow-hidden select-none flex flex-col justify-between ${
        isShowcase ? "p-6 sm:p-10" : "p-4 sm:p-5"
      } ${className}`}
    >
      {/* Top chrome strip */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] pb-2.5">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F4F4F2]" />
          <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#C7C7C2]">
            NLP.PIPELINE / PARSER
          </span>
        </div>
        <span className="font-mono text-[10px] text-[#575753] tabular">
          {isShowcase ? "LATENCY 142MS · " : ""}v2.4
        </span>
      </div>

      {/* Center workspace */}
      <div
        className={`relative z-10 grid grid-cols-12 gap-3 sm:gap-4 my-auto py-3 ${
          isShowcase ? "max-w-4xl mx-auto w-full gap-6 py-6" : ""
        }`}
      >
        {/* Left: Scanned Document Miniature */}
        <div className="col-span-5 relative rounded-md border border-white/[0.1] bg-[#0F0F0F] p-2.5 sm:p-3 overflow-hidden">
          {/* Animated vertical scanline */}
          <div
            aria-hidden="true"
            className="animate-scanline pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-transparent via-white/25 to-transparent border-b border-white/60"
          />

          <div className="space-y-1.5 sm:space-y-2">
            <div className="h-2 w-3/5 bg-[#F4F4F2]/80 rounded-[1px]" />
            <div className="h-1 w-2/5 bg-white/20 rounded-[1px]" />
            <div className="pt-1.5 space-y-1.5">
              <div className="h-1 w-full bg-white/12 rounded-[1px]" />
              <div className="h-1 w-5/6 bg-white/12 rounded-[1px]" />
              <div className="h-1 w-11/12 bg-white/22 rounded-[1px]" />
              <div className="h-1 w-3/4 bg-white/10 rounded-[1px]" />
            </div>

            {/* Extracted token chips */}
            <div className="pt-2 flex flex-wrap gap-1">
              {tokens.slice(0, isShowcase ? 6 : 4).map((tok, i) => {
                const highlighted = i % candidates.length === activeIndex;
                return (
                  <span
                    key={tok}
                    className={`font-mono text-[8px] sm:text-[9px] px-1.5 py-0.5 rounded-[2px] border transition-all duration-500 ${
                      highlighted
                        ? "bg-[#F4F4F2] text-[#060606] border-[#F4F4F2]"
                        : "bg-white/[0.03] text-[#8F8F8A] border-white/[0.08]"
                    }`}
                  >
                    {tok}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Live Ranked Match Scores */}
        <div className="col-span-7 flex flex-col justify-center space-y-2 sm:space-y-2.5">
          {candidates.map((cand, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <div
                key={cand.id}
                className={`rounded-md border px-2.5 sm:px-3 py-1.5 sm:py-2 transition-all duration-500 ${
                  isSelected
                    ? "border-white/35 bg-white/[0.06]"
                    : "border-white/[0.07] bg-[#0D0D0D]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[9px] text-[#575753] tabular">
                      {cand.id}
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-medium text-[#F4F4F2] truncate">
                      {cand.role}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] sm:text-[11px] font-semibold text-[#F4F4F2] tabular">
                    {cand.score}%
                  </span>
                </div>

                {/* Progress bar */}
                <div className="h-[3px] w-full bg-white/[0.08] overflow-hidden rounded-full">
                  <motion.div
                    initial={false}
                    animate={{
                      width: `${cand.score}%`,
                      opacity: isSelected ? 1 : 0.45,
                    }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full bg-[#F4F4F2]"
                  />
                </div>

                {isShowcase && (
                  <p className="font-mono text-[9px] text-[#8F8F8A] mt-1.5 tracking-wide">
                    {cand.match}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom telemetry bar */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-white/[0.06] font-mono text-[9px] text-[#575753] uppercase tracking-[0.14em]">
        <span>ENTITY.EXTRACT</span>
        <div className="flex items-end gap-[2px] h-2.5">
          {[0.4, 0.9, 0.6, 1, 0.5, 0.8, 0.3, 0.95].map((h, i) => (
            <span
              key={i}
              className="w-[2px] bg-[#F4F4F2]/60 animate-wave-bar"
              style={{
                height: `${h * 10}px`,
                animationDelay: `${i * 0.14}s`,
              }}
            />
          ))}
        </div>
        <span>RANKED · OK</span>
      </div>
    </div>
  );
}

/* =========================================================================
 * 02. WHATSAPP APPOINTMENT BOOKING — Live Slot Scheduler & Dispatch Visual
 * ========================================================================= */
export function WhatsAppBookingVisual({ mode = "card", className = "" }: VisualProps) {
  const prefersReduced = useReducedMotion();
  const [slotIdx, setSlotIdx] = useState(2);

  const slots = [
    { day: "MON", time: "09:30", state: "booked" },
    { day: "MON", time: "11:00", state: "open" },
    { day: "TUE", time: "14:00", state: "open" },
    { day: "TUE", time: "16:30", state: "booked" },
    { day: "WED", time: "10:00", state: "open" },
    { day: "WED", time: "15:00", state: "open" },
  ];

  const openIndices = [1, 2, 4, 5];

  useEffect(() => {
    if (prefersReduced) return;
    let pointer = 1;
    const id = setInterval(() => {
      pointer = (pointer + 1) % openIndices.length;
      setSlotIdx(openIndices[pointer]);
    }, 2100);
    return () => clearInterval(id);
  }, [prefersReduced]);

  const activeSlot = slots[slotIdx];
  const isShowcase = mode === "showcase";

  return (
    <div
      className={`relative w-full h-full bg-[#090909] text-[#F4F4F2] overflow-hidden select-none flex flex-col justify-between ${
        isShowcase ? "p-6 sm:p-10" : "p-4 sm:p-5"
      } ${className}`}
    >
      {/* Top chrome strip */}
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full border border-[#F4F4F2]" />
          <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#C7C7C2]">
            SLOT.ENGINE / DISPATCH
          </span>
        </div>
        <span className="font-mono text-[10px] text-[#575753] tabular">
          0 CONFLICTS
        </span>
      </div>

      {/* Main layout */}
      <div
        className={`grid grid-cols-12 gap-3 sm:gap-4 my-auto py-3 ${
          isShowcase ? "max-w-4xl mx-auto w-full gap-6 py-6" : ""
        }`}
      >
        {/* Left: Slot Matrix */}
        <div className="col-span-6 grid grid-cols-2 gap-1.5 sm:gap-2">
          {slots.map((slot, i) => {
            const isActive = i === slotIdx;
            const isBooked = slot.state === "booked";
            return (
              <div
                key={`${slot.day}-${slot.time}`}
                className={`rounded-md border px-2 py-2 sm:py-2.5 transition-all duration-500 flex flex-col justify-between ${
                  isActive
                    ? "bg-[#F4F4F2] text-[#060606] border-[#F4F4F2]"
                    : isBooked
                    ? "bg-transparent text-[#575753] border-dashed border-white/[0.08]"
                    : "bg-[#0F0F0F] text-[#C7C7C2] border-white/[0.09]"
                }`}
              >
                <span className="font-mono text-[8px] tracking-[0.14em] opacity-70">
                  {slot.day}
                </span>
                <span
                  className={`font-mono text-[10px] sm:text-xs font-semibold tabular ${
                    isBooked ? "line-through opacity-50" : ""
                  }`}
                >
                  {slot.time}
                </span>
              </div>
            );
          })}
        </div>

        {/* Right: Outgoing Message Bubble Preview */}
        <div className="col-span-6 flex flex-col justify-center gap-2">
          <div className="rounded-lg rounded-bl-sm border border-white/[0.14] bg-[#111111] p-2.5 sm:p-3 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[8px] tracking-[0.16em] uppercase text-[#8F8F8A]">
                MSG.OUT
              </span>
              <span className="font-mono text-[8px] text-[#575753]">NOW</span>
            </div>
            <p className="text-[10px] sm:text-[11px] leading-snug text-[#F4F4F2]">
              Confirmed for{" "}
              <span className="font-mono font-semibold underline decoration-white/40 underline-offset-2">
                {activeSlot.day} {activeSlot.time}
              </span>
              .
            </p>
            <div className="flex items-center justify-between pt-0.5">
              <span className="font-mono text-[8px] text-[#8F8F8A] tabular">
                REF #{1042 + slotIdx}
              </span>
              <span className="font-mono text-[9px] tracking-tighter text-[#F4F4F2]">
                ✓✓
              </span>
            </div>
          </div>

          <div className="rounded-md border border-white/[0.07] bg-[#0D0D0D] px-2.5 py-1.5 flex items-center justify-between font-mono text-[9px] text-[#8F8F8A]">
            <span>PAYLOAD</span>
            <span className="text-[#F4F4F2]">SYNCED</span>
          </div>
        </div>
      </div>

      {/* Bottom status */}
      <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] font-mono text-[9px] text-[#575753] uppercase tracking-[0.14em]">
        <span>NEXT.JS / TS</span>
        <span>LOCK → {activeSlot.day} {activeSlot.time}</span>
        <span>DELIVERED</span>
      </div>
    </div>
  );
}

/* =========================================================================
 * 03. NERDY AI STUDIO — Live Monochrome Code Editor & Streaming Terminal
 * ========================================================================= */
export function NerdyStudioVisual({ mode = "card", className = "" }: VisualProps) {
  const prefersReduced = useReducedMotion();
  const [lineStep, setLineStep] = useState(4);

  const lines = [
    { num: "01", text: "const explain = async (ast) => {", dim: true },
    { num: "02", text: "  const ctx = await auth.verify();", dim: false },
    { num: "03", text: "  return stream(gemini, { ast, ctx });", dim: false },
    { num: "04", text: "};", dim: true },
    { num: "05", text: "// → complexity: O(n log n)", dim: true },
  ];

  useEffect(() => {
    if (prefersReduced) return;
    const id = setInterval(() => {
      setLineStep((prev) => (prev >= lines.length ? 1 : prev + 1));
    }, 1150);
    return () => clearInterval(id);
  }, [prefersReduced, lines.length]);

  const isShowcase = mode === "showcase";

  return (
    <div
      className={`relative w-full h-full bg-[#090909] text-[#F4F4F2] overflow-hidden select-none flex flex-col justify-between ${
        isShowcase ? "p-6 sm:p-10" : "p-4 sm:p-5"
      } ${className}`}
    >
      {/* Top chrome tab bar */}
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
            <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
            <span className="w-1.5 h-1.5 rounded-full bg-white/15" />
          </div>
          <span className="font-mono text-[10px] tracking-[0.1em] text-[#C7C7C2]">
            workbench.ts
          </span>
        </div>
        <span className="font-mono text-[10px] text-[#575753] tabular">
          STREAM · 38 tok/s
        </span>
      </div>

      {/* Code Pane + Output */}
      <div
        className={`my-auto py-3 space-y-2.5 ${
          isShowcase ? "max-w-4xl mx-auto w-full py-6 space-y-4" : ""
        }`}
      >
        <div className="rounded-md border border-white/[0.09] bg-[#0D0D0D] p-3 sm:p-4 font-mono text-[10px] sm:text-[11px] leading-[1.65] overflow-hidden">
          {lines.map((line, i) => {
            const visible = i < lineStep;
            const isCurrent = i === lineStep - 1;
            return (
              <div
                key={line.num}
                className={`flex items-center gap-3 transition-opacity duration-300 ${
                  visible ? "opacity-100" : "opacity-15"
                }`}
              >
                <span className="text-[#575753] tabular w-4 shrink-0 text-[9px]">
                  {line.num}
                </span>
                <span
                  className={`truncate ${
                    line.dim ? "text-[#8F8F8A]" : "text-[#F4F4F2]"
                  }`}
                >
                  {line.text}
                  {isCurrent && (
                    <span className="inline-block w-[5px] h-[11px] bg-[#F4F4F2] ml-1 align-middle animate-caret" />
                  )}
                </span>
              </div>
            );
          })}
        </div>

        {/* Minimal response strip */}
        <div className="flex items-center justify-between gap-2 rounded-md border border-white/[0.07] bg-white/[0.02] px-3 py-1.5 font-mono text-[9px] text-[#8F8F8A]">
          <span className="truncate">
            <span className="text-[#F4F4F2] mr-1.5">&gt;</span>
            RLS policy active · session persisted
          </span>
          <span className="text-[#F4F4F2] shrink-0 tabular">
            {lineStep}/{lines.length}
          </span>
        </div>
      </div>

      {/* Bottom status */}
      <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] font-mono text-[9px] text-[#575753] uppercase tracking-[0.14em]">
        <span>GEMINI / SUPABASE</span>
        <span>MODE: EXPLAIN</span>
        <span>READY</span>
      </div>
    </div>
  );
}

/* =========================================================================
 * 04. SMART PARKING SYSTEM — Live Architectural IoT Bay Telemetry Map
 * ========================================================================= */
export function SmartParkingVisual({ mode = "card", className = "" }: VisualProps) {
  const prefersReduced = useReducedMotion();
  const [occupied, setOccupied] = useState<number[]>([0, 2, 3, 5, 7, 9, 10]);

  const bayLabels = [
    "A01", "A02", "A03", "A04", "A05", "A06",
    "B01", "B02", "B03", "B04", "B05", "B06",
  ];

  useEffect(() => {
    if (prefersReduced) return;
    let tick = 0;
    const toggleSequence = [1, 3, 4, 9, 6, 0, 11, 2];
    const id = setInterval(() => {
      const target = toggleSequence[tick % toggleSequence.length];
      tick += 1;
      setOccupied((prev) =>
        prev.includes(target) ? prev.filter((x) => x !== target) : [...prev, target]
      );
    }, 1800);
    return () => clearInterval(id);
  }, [prefersReduced]);

  const isShowcase = mode === "showcase";
  const openCount = bayLabels.length - occupied.length;

  return (
    <div
      className={`relative w-full h-full bg-[#090909] text-[#F4F4F2] overflow-hidden select-none flex flex-col justify-between ${
        isShowcase ? "p-6 sm:p-10" : "p-4 sm:p-5"
      } ${className}`}
    >
      {/* Top chrome strip */}
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2 items-center justify-center">
            <span className="animate-sensor-ping absolute inline-flex h-full w-full rounded-full bg-[#F4F4F2]" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#F4F4F2]" />
          </span>
          <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#C7C7C2]">
            IOT.BAY / TELEMETRY
          </span>
        </div>
        <span className="font-mono text-[10px] text-[#F4F4F2] tabular">
          {String(openCount).padStart(2, "0")} OPEN / {bayLabels.length}
        </span>
      </div>

      {/* Parking Bay Grid */}
      <div
        className={`my-auto py-3 space-y-2.5 ${
          isShowcase ? "max-w-4xl mx-auto w-full py-6 space-y-4" : ""
        }`}
      >
        {/* Row A */}
        <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
          {bayLabels.slice(0, 6).map((label, idx) => {
            const isOcc = occupied.includes(idx);
            return (
              <div
                key={label}
                className={`relative rounded-[3px] border h-11 sm:h-14 flex flex-col items-center justify-between p-1.5 transition-all duration-500 ${
                  isOcc
                    ? "bg-[#F4F4F2] border-[#F4F4F2] text-[#060606]"
                    : "bg-[#0D0D0D] border-white/[0.12] border-dashed text-[#8F8F8A]"
                }`}
              >
                <span className="font-mono text-[8px] tabular leading-none">
                  {label}
                </span>
                <span
                  className={`w-full h-[2px] rounded-full ${
                    isOcc ? "bg-[#060606]/40" : "bg-white/10"
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Center driving lane divider */}
        <div className="flex items-center gap-2 py-0.5">
          <div className="flex-1 border-t border-dashed border-white/[0.12]" />
          <span className="font-mono text-[8px] tracking-[0.22em] text-[#575753]">
            LANE 01 →
          </span>
          <div className="flex-1 border-t border-dashed border-white/[0.12]" />
        </div>

        {/* Row B */}
        <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
          {bayLabels.slice(6, 12).map((label, offset) => {
            const idx = offset + 6;
            const isOcc = occupied.includes(idx);
            return (
              <div
                key={label}
                className={`relative rounded-[3px] border h-11 sm:h-14 flex flex-col items-center justify-between p-1.5 transition-all duration-500 ${
                  isOcc
                    ? "bg-[#F4F4F2] border-[#F4F4F2] text-[#060606]"
                    : "bg-[#0D0D0D] border-white/[0.12] border-dashed text-[#8F8F8A]"
                }`}
              >
                <span className="font-mono text-[8px] tabular leading-none">
                  {label}
                </span>
                <span
                  className={`w-full h-[2px] rounded-full ${
                    isOcc ? "bg-[#060606]/40" : "bg-white/10"
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom pipeline readout */}
      <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] font-mono text-[9px] text-[#575753] uppercase tracking-[0.14em]">
        <span>ESP32</span>
        <span>→ FASTAPI →</span>
        <span>AWS RDS</span>
      </div>
    </div>
  );
}

/* =========================================================================
 * FALLBACK SYSTEM VISUAL (for modal / extra projects — zero AI images)
 * ========================================================================= */
export function GenericSystemVisual({
  title,
  mode = "card",
  className = "",
}: VisualProps & { title?: string }) {
  return (
    <div
      className={`relative w-full h-full bg-[#090909] text-[#F4F4F2] overflow-hidden select-none flex flex-col items-center justify-center p-6 ${className}`}
    >
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-white/[0.14] animate-orbit-slow" />
        <div className="absolute inset-3 rounded-full border border-dashed border-white/[0.2] animate-orbit-reverse" />
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#C7C7C2]">
          SYS
        </span>
      </div>
      {title && (
        <span className="mt-4 font-mono text-[10px] tracking-[0.16em] uppercase text-[#8F8F8A] truncate max-w-full">
          {title}
        </span>
      )}
    </div>
  );
}

/* =========================================================================
 * DISPATCHER
 * ========================================================================= */
export function ProjectVisual({
  slug,
  title,
  mode = "card",
  className = "",
}: {
  slug?: string;
  title?: string;
  mode?: "card" | "showcase";
  className?: string;
}) {
  const key = (slug || "").toLowerCase();

  if (key.includes("resume")) {
    return <ResumeScreeningVisual mode={mode} className={className} />;
  }
  if (key.includes("whatsapp") || key.includes("appointment")) {
    return <WhatsAppBookingVisual mode={mode} className={className} />;
  }
  if (key.includes("nerdy")) {
    return <NerdyStudioVisual mode={mode} className={className} />;
  }
  if (key.includes("parking") || key.includes("iot")) {
    return <SmartParkingVisual mode={mode} className={className} />;
  }
  return <GenericSystemVisual title={title} mode={mode} className={className} />;
}

export default ProjectVisual;
