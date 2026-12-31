import { Check, Cloud, Code2 } from "lucide-react";

const primaryBars = [
  { height: "48%", delay: "0ms" },
  { height: "72%", delay: "260ms" },
  { height: "58%", delay: "520ms" },
  { height: "90%", delay: "780ms" },
  { height: "68%", delay: "1040ms" },
];

const secondaryBars = [
  { height: "42%", delay: "150ms" },
  { height: "62%", delay: "420ms" },
  { height: "50%", delay: "680ms" },
  { height: "82%", delay: "940ms" },
];

export function HeroTechVisual() {
  return (
    <div
      role="img"
      aria-label="Smooth animated illustration showing a modern web laptop, mobile app, cloud verification badge, and live analytics charts"
      className="ats-hero-visual relative aspect-[16/10] w-full overflow-hidden rounded-[28px] bg-gradient-to-br from-[#F7F5FF] via-[#EEF5FF] to-[#E6FAFF] border border-white/95 shadow-[0_28px_60px_-24px_rgba(124,42,232,0.24)] select-none"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 left-1/4 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(157,57,255,0.22)_0%,transparent_70%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 right-1/6 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(0,194,243,0.24)_0%,transparent_70%)] blur-2xl"
      />

      {/* Tilted glowing orbital ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{ perspective: "900px" }}
      >
        <div className="ats-orbit-ring h-[88%] w-[88%] rounded-full border-2 border-transparent [background:conic-gradient(from_0deg,transparent_0deg,rgba(157,57,255,0.55)_90deg,rgba(0,194,243,0.85)_170deg,transparent_240deg)_border-box] [mask:linear-gradient(#fff_0_0)_padding-box,linear-gradient(#fff_0_0)] [mask-composite:exclude]" />
      </div>

      {/* Decorative floating orbs */}
      <span
        aria-hidden="true"
        className="ats-drift absolute top-[9%] left-[44%] h-4 w-4 rounded-full bg-gradient-to-br from-[#00D5FD] to-[#165BF1] shadow-[0_6px_16px_rgba(0,194,243,0.45)]"
      />
      <span
        aria-hidden="true"
        className="ats-drift-alt absolute top-[12%] right-[8%] h-10 w-10 rounded-full border-[5px] border-[#00C2F3]/55 shadow-[0_8px_18px_rgba(0,194,243,0.25)]"
      />
      <span
        aria-hidden="true"
        className="ats-drift absolute bottom-[14%] left-[7%] h-3 w-3 rounded-full bg-[#9D39FF]/70 shadow-[0_4px_12px_rgba(157,57,255,0.4)]"
      />

      {/* Laptop centerpiece */}
      <div className="ats-drift absolute left-[18%] top-[28%] w-[56%] z-10">
        <div className="rounded-[16px] bg-gradient-to-br from-[#10234B] via-[#0F172A] to-[#1E1B4B] p-2.5 sm:p-3 shadow-[0_22px_40px_-14px_rgba(16,35,75,0.48)] border border-white/15">
          <div className="flex items-center gap-1.5 mb-2">
            <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
            <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
            <span className="h-2 w-2 rounded-full bg-[#28C840]" />
          </div>
          <div className="relative aspect-[16/9.4] rounded-[10px] bg-gradient-to-br from-[#0C1938] to-[#1B1052] flex flex-col items-center justify-center overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,194,243,0.26)_0%,transparent_65%)]"
            />
            <Code2 className="relative z-10 w-12 h-12 sm:w-14 sm:h-14 text-[#00D5FD] drop-shadow-[0_0_16px_rgba(0,213,253,0.8)] animate-pulse" />
            <div className="relative z-10 mt-2.5 flex items-center gap-1.5">
              <span className="h-1.5 w-8 rounded-full bg-[#9D39FF]/80" />
              <span className="h-1.5 w-5 rounded-full bg-[#00D5FD]/80" />
              <span className="h-1.5 w-3 rounded-full bg-white/50" />
            </div>
          </div>
        </div>
        <div className="mx-auto -mt-0.5 h-2.5 w-[108%] -ml-[4%] rounded-b-[12px] bg-gradient-to-b from-[#E2E8F0] to-[#CBD5E1] shadow-[0_12px_22px_-8px_rgba(16,35,75,0.35)]" />
      </div>

      {/* Floating cloud + verified badge */}
      <div className="ats-drift-alt absolute left-[9%] top-[16%] z-20 flex items-center">
        <div className="relative flex h-14 w-16 sm:h-16 sm:w-20 items-center justify-center rounded-[20px] bg-white/85 backdrop-blur-md border border-white shadow-[0_16px_30px_-10px_rgba(22,91,241,0.28)]">
          <Cloud className="w-9 h-9 sm:w-11 sm:h-11 text-[#38BDF8] fill-[#BAE6FD]/60" />
          <span className="absolute -right-2.5 -bottom-1.5 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#00D5FD] to-[#165BF1] text-white shadow-[0_6px_16px_rgba(0,194,243,0.5)]">
            <Check className="w-4 h-4 stroke-[3]" />
          </span>
        </div>
      </div>

      {/* Primary glass analytics card */}
      <div className="ats-drift absolute right-[13%] top-[15%] z-20 w-[30%] rounded-[16px] bg-white/82 backdrop-blur-md border border-white p-2.5 sm:p-3 shadow-[0_18px_36px_-12px_rgba(22,91,241,0.26)]">
        <div className="flex items-center gap-1 mb-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#9D39FF]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#165BF1]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#00C2F3]" />
        </div>
        <div className="flex items-end justify-between gap-1.5 h-12 sm:h-14">
          {primaryBars.map((bar, index) => (
            <span
              key={index}
              style={{ height: bar.height, animationDelay: bar.delay }}
              className="ats-bar-animate flex-1 rounded-t-[5px] bg-gradient-to-t from-[#165BF1] via-[#4F8CF9] to-[#00D5FD]"
            />
          ))}
        </div>
      </div>

      {/* Secondary glass analytics card */}
      <div className="ats-drift-alt absolute right-[4%] top-[44%] z-10 w-[23%] rounded-[14px] bg-white/75 backdrop-blur-md border border-white p-2 shadow-[0_14px_28px_-12px_rgba(124,42,232,0.2)]">
        <div className="flex items-end justify-between gap-1 h-9 sm:h-10">
          {secondaryBars.map((bar, index) => (
            <span
              key={index}
              style={{ height: bar.height, animationDelay: bar.delay }}
              className="ats-bar-animate flex-1 rounded-t-[4px] bg-gradient-to-t from-[#7C2AE8] to-[#00C2F3]"
            />
          ))}
        </div>
      </div>

      {/* Floating smartphone with ATS brand mark */}
      <div className="ats-drift-alt absolute right-[18%] bottom-[9%] z-30 w-[18%] min-w-[72px] rounded-[20px] bg-[#0F172A] p-1.5 shadow-[0_22px_38px_-12px_rgba(16,35,75,0.52)] border border-white/25">
        <div className="aspect-[9/17] rounded-[15px] bg-white flex flex-col items-center justify-between py-2.5 px-2">
          <span className="h-1 w-6 rounded-full bg-slate-200" />
          <div className="flex flex-col items-center gap-1">
            <svg
              className="w-8 h-8 sm:w-9 sm:h-9"
              viewBox="0 0 40 40"
              fill="none"
            >
              <defs>
                <linearGradient id="atsPhoneGrad" x1="0" y1="0" x2="40" y2="40">
                  <stop offset="0%" stopColor="#9D39FF" />
                  <stop offset="55%" stopColor="#165BF1" />
                  <stop offset="100%" stopColor="#00D5FD" />
                </linearGradient>
              </defs>
              <path
                d="M20 5L34 33L20 26L6 33L20 5Z"
                fill="url(#atsPhoneGrad)"
              />
            </svg>
            <span className="h-1.5 w-8 rounded-full bg-[#EFEAFF]" />
          </div>
          <span className="h-1 w-7 rounded-full bg-slate-300" />
        </div>
      </div>
    </div>
  );
}
