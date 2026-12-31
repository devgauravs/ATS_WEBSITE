import {
  CheckCircle2,
  Cloud,
  Code2,
  Globe,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";

const miniBars = [
  { height: "42%", delay: "0ms" },
  { height: "68%", delay: "220ms" },
  { height: "54%", delay: "440ms" },
  { height: "90%", delay: "660ms" },
];

export function WhoWeAreVisual() {
  return (
    <div
      role="img"
      aria-label="Smooth animated illustration representing Arthtech Supports IT service infrastructure, expert team, cloud uptime, web and mobile engineering, and business growth"
      className="ats-infra-visual relative z-10 aspect-[16/10] w-full overflow-hidden rounded-[26px] border border-white/95 bg-gradient-to-br from-[#F8F6FF] via-[#F0F5FF] to-[#E9FAFF] shadow-[0_26px_58px_-22px_rgba(124,42,232,0.24)] select-none"
    >
      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -left-10 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(157,57,255,0.22)_0%,transparent_70%)] blur-2xl animate-pulse-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -right-10 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(0,194,243,0.24)_0%,transparent_70%)] blur-2xl animate-pulse-glow"
      />

      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 [background-image:linear-gradient(rgba(124,42,232,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(124,42,232,0.06)_1px,transparent_1px)] [background-size:32px_32px]"
      />

      {/* Animated SVG connection lines */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 640 400"
        fill="none"
      >
        <defs>
          <linearGradient id="atsFlowGrad" x1="0" y1="0" x2="640" y2="400">
            <stop offset="0%" stopColor="#9D39FF" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#165BF1" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#00C2F3" stopOpacity="0.75" />
          </linearGradient>
        </defs>
        <path
          d="M150 112 Q250 140 320 200"
          stroke="url(#atsFlowGrad)"
          strokeWidth="2"
          strokeDasharray="6 6"
          className="ats-flow-line"
        />
        <path
          d="M490 112 Q390 140 320 200"
          stroke="url(#atsFlowGrad)"
          strokeWidth="2"
          strokeDasharray="6 6"
          className="ats-flow-line"
        />
        <path
          d="M150 296 Q250 260 320 200"
          stroke="url(#atsFlowGrad)"
          strokeWidth="2"
          strokeDasharray="6 6"
          className="ats-flow-line"
        />
        <path
          d="M490 296 Q390 260 320 200"
          stroke="url(#atsFlowGrad)"
          strokeWidth="2"
          strokeDasharray="6 6"
          className="ats-flow-line"
        />
      </svg>

      {/* Top status chip */}
      <div className="absolute top-3 sm:top-4 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-white/88 backdrop-blur-md border border-border-soft px-2.5 sm:px-3.5 py-0.5 sm:py-1 text-[10px] sm:text-[11.5px] font-bold text-navy shadow-sm whitespace-nowrap">
        <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-emerald-500 animate-pulse" />
        <span>Live IT Service Infrastructure</span>
      </div>

      {/* Central ATS Hub */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
        <div
          aria-hidden="true"
          className="absolute -inset-4 sm:-inset-6 rounded-full border border-dashed border-primary/35 animate-[spin_20s_linear_infinite]"
        />
        <div
          aria-hidden="true"
          className="absolute -inset-2 sm:-inset-3 rounded-full bg-[radial-gradient(circle,rgba(124,42,232,0.28)_0%,rgba(0,194,243,0.16)_58%,transparent_75%)] animate-pulse-glow"
        />
        <div className="relative h-14 w-14 sm:h-20 sm:w-20 md:h-24 md:w-24 rounded-[18px] sm:rounded-[26px] bg-brand-gradient text-white flex flex-col items-center justify-center shadow-[0_18px_38px_-10px_rgba(124,42,232,0.52)] border border-white/40">
          <Globe className="w-6 h-6 sm:w-8 sm:h-8 md:w-9 md:h-9" />
          <span className="text-[8.5px] sm:text-[10px] font-extrabold tracking-[0.12em] mt-0.5">
            ATS
          </span>
        </div>
      </div>

      {/* Node 1: Web & Mobile */}
      <div className="ats-drift absolute left-[3%] sm:left-[7%] top-[19%] sm:top-[18%] z-20 flex items-center gap-1.5 sm:gap-2.5 rounded-[12px] sm:rounded-[16px] bg-white/92 backdrop-blur-md border border-white px-2 py-1.5 sm:px-3 sm:py-2.5 shadow-[0_14px_30px_-12px_rgba(16,35,75,0.2)]">
        <span className="h-7 w-7 sm:h-9 sm:w-9 rounded-[9px] sm:rounded-[11px] bg-icon-soft text-primary flex items-center justify-center shrink-0">
          <Code2 className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5" />
        </span>
        <div className="leading-tight pr-0.5 sm:pr-1">
          <span className="block text-[10px] sm:text-[12.5px] font-bold text-navy whitespace-nowrap">
            Web &amp; Mobile
          </span>
          <span className="hidden sm:block text-[10.5px] text-muted">
            Full-Stack
          </span>
        </div>
      </div>

      {/* Node 2: Cloud Uptime */}
      <div className="ats-drift-alt absolute right-[3%] sm:right-[7%] top-[19%] sm:top-[18%] z-20 flex items-center gap-1.5 sm:gap-2.5 rounded-[12px] sm:rounded-[16px] bg-white/92 backdrop-blur-md border border-white px-2 py-1.5 sm:px-3 sm:py-2.5 shadow-[0_14px_30px_-12px_rgba(0,194,243,0.24)]">
        <span className="h-7 w-7 sm:h-9 sm:w-9 rounded-[9px] sm:rounded-[11px] bg-[#E6FAFF] text-[#0284C7] flex items-center justify-center shrink-0">
          <Cloud className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5" />
        </span>
        <div className="leading-tight pr-0.5 sm:pr-1">
          <span className="block text-[10px] sm:text-[12.5px] font-bold text-navy whitespace-nowrap">
            99.9% Uptime
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 text-[10.5px] text-emerald-600 font-semibold">
            <CheckCircle2 className="w-3 h-3" /> Cloud Ready
          </span>
        </div>
      </div>

      {/* Node 3: Dedicated Team */}
      <div className="ats-drift-alt absolute left-[3%] sm:left-[7%] bottom-[10%] sm:bottom-[13%] z-20 flex items-center gap-1.5 sm:gap-2.5 rounded-[12px] sm:rounded-[16px] bg-white/92 backdrop-blur-md border border-white px-2 py-1.5 sm:px-3 sm:py-2.5 shadow-[0_14px_30px_-12px_rgba(124,42,232,0.22)]">
        <span className="h-7 w-7 sm:h-9 sm:w-9 rounded-[9px] sm:rounded-[11px] bg-[#F3EBFF] text-[#7C2AE8] flex items-center justify-center shrink-0">
          <Users className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5" />
        </span>
        <div className="leading-tight pr-0.5 sm:pr-1">
          <span className="block text-[10px] sm:text-[12.5px] font-bold text-navy whitespace-nowrap">
            Expert Team
          </span>
          <span className="hidden sm:block text-[10.5px] text-muted">
            10+ Years
          </span>
        </div>
      </div>

      {/* Node 4: Growth & Analytics */}
      <div className="ats-drift absolute right-[3%] sm:right-[7%] bottom-[9%] sm:bottom-[12%] z-20 rounded-[12px] sm:rounded-[16px] bg-white/92 backdrop-blur-md border border-white px-2 py-1.5 sm:px-3 sm:py-2.5 shadow-[0_14px_30px_-12px_rgba(22,91,241,0.22)]">
        <div className="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-1.5">
          <TrendingUp className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary" />
          <span className="text-[10px] sm:text-[11.5px] font-bold text-navy whitespace-nowrap">
            120+ Shipped
          </span>
        </div>
        <div className="flex items-end gap-1 h-4 sm:h-6 w-16 sm:w-24">
          {miniBars.map((bar, index) => (
            <span
              key={index}
              style={{ height: bar.height, animationDelay: bar.delay }}
              className="ats-bar-animate flex-1 rounded-t-[3px] bg-gradient-to-t from-[#7C2AE8] via-[#165BF1] to-[#00D5FD]"
            />
          ))}
        </div>
      </div>

      {/* Bottom security pill */}
      <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white/85 backdrop-blur-md border border-border-soft px-3 py-1 text-[10.5px] font-semibold text-navy absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20">
        <ShieldCheck className="w-3.5 h-3.5 text-primary" />
        <span>End-to-End Delivery</span>
      </div>
    </div>
  );
}
