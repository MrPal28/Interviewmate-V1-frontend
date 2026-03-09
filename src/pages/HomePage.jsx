
import Ai from "/assets/images/Ai.jpg";
import Business from "/assets/images/Business.jpg";
import coding from "/assets/images/coding.jpg";
import interview from "/assets/images/interview.jpg";
import { motion } from "framer-motion";
import Navbar from "../layout/NavBar";
import Footer from "../layout/Footer";
import { Link } from "react-router-dom";

const cardMeta = [
  { tag: "Mock Interview"},
  { tag: "Coding" },
  { tag: "Practice" },
  { tag: "AI Coach"},
];

const images = [interview, coding, Business, Ai];

const features = [
  {
    title: "Resume Builder",
    description: "Create resumes that stand out and open doors to your career goals.",
    icon: "🧠", tag: "Builder",
    accent: "bg-[radial-gradient(ellipse_at_top_left,rgba(99,179,237,0.12),transparent_70%)]",
    iconBg: "bg-[#38bdf8]", glow: "shadow-[0_0_24px] shadow-[#38bdf8]/45",
    tagColor: "text-[#38bdf8] bg-[#38bdf8]/10", dot: "bg-[#38bdf8]",
  },
  {
    title: "AI-Powered Mock Interviews",
    description: "Practice real interview scenarios with AI feedback on answers, tone, and confidence.",
    icon: "🤖", tag: "AI Powered",
    accent: "bg-[radial-gradient(ellipse_at_top_left,rgba(139,92,246,0.12),transparent_70%)]",
    iconBg: "bg-[#8b5cf6]", glow: "shadow-[0_0_24px] shadow-[#8b5cf6]/45",
    tagColor: "text-[#a78bfa] bg-[#a78bfa]/10", dot: "bg-[#8b5cf6]",
  },
  {
    title: "Resume Analyzer",
    description: "Upload your resume and get instant AI suggestions to improve ATS score and content.",
    icon: "🔍", tag: "Analyzer",
    accent: "bg-[radial-gradient(ellipse_at_top_left,rgba(6,182,212,0.12),transparent_70%)]",
    iconBg: "bg-[#06b6d4]", glow: "shadow-[0_0_24px] shadow-[#06b6d4]/45",
    tagColor: "text-[#22d3ee] bg-[#22d3ee]/10", dot: "bg-[#06b6d4]",
  },
  {
    title: "Coding Practice",
    description: "Solve curated coding problems from beginner to advanced interview levels.",
    icon: "💻", tag: "Practice",
    accent: "bg-[radial-gradient(ellipse_at_top_left,rgba(14,165,233,0.12),transparent_70%)]",
    iconBg: "bg-[#0ea5e9]", glow: "shadow-[0_0_24px] shadow-[#0ea5e9]/45",
    tagColor: "text-[#38bdf8] bg-[#38bdf8]/10", dot: "bg-[#0ea5e9]",
  },
  {
    title: "Code Editor & Runner",
    description: "Write, compile, and run code directly in the browser with multiple languages.",
    icon: "⌨️", tag: "Live Editor",
    accent: "bg-[radial-gradient(ellipse_at_top_left,rgba(20,184,166,0.12),transparent_70%)]",
    iconBg: "bg-[#14b8a6]", glow: "shadow-[0_0_24px] shadow-[#14b8a6]/45",
    tagColor: "text-[#2dd4bf] bg-[#2dd4bf]/10", dot: "bg-[#14b8a6]",
  },
  {
    title: "Resume Based Job Matching",
    description: "AI matches your resume with suitable job roles and required skill gaps.",
    icon: "💼", tag: "Coming Soon",
    accent: "bg-[radial-gradient(ellipse_at_top_left,rgba(99,102,241,0.12),transparent_70%)]",
    iconBg: "bg-[#6366f1]", glow: "shadow-[0_0_24px] shadow-[#6366f1]/35",
    tagColor: "text-[#818cf8] bg-[#818cf8]/10", dot: "bg-[#6366f1]",
    comingSoon: true,
  },
];

const TICKER_ITEMS = [
  "AI-Powered Practice", "Real-time Feedback", "1000+ Questions",
  "Personalized Learning", "Skill Assessment", "Mock Interviews",
  "AI-Powered Practice", "Real-time Feedback", "1000+ Questions",
  "Personalized Learning", "Skill Assessment", "Mock Interviews",
];

function HeroSection() {
  return (
    <>
    <section className="relative min-h-screen pt-20 pb-16 lg:pt-32 lg:pb-24 overflow-hidden flex items-center">
      {/* Orbs */}
      <div className="absolute -top-[10%] -left-[10%] w-125 h-125 rounded-full bg-[rgba(79,70,229,0.18)] blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-[10%] -right-[10%] w-150 h-150 rounded-full bg-[rgba(6,182,212,0.10)] blur-[120px] pointer-events-none" />
      <div className="absolute top-[25%] -right-[12%] w-100 h-175 rounded-full bg-[rgba(99,102,241,0.10)] blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-110 h-100 rounded-full bg-[rgba(139,92,246,0.08)] blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full flex flex-col lg:flex-row gap-16 lg:gap-12 items-center">

        {/* ── LEFT: Text Content ── */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full lg:w-1/2 flex flex-col items-start text-left"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/25 text-[#38bdf8] text-xs font-bold tracking-widest uppercase mb-6 font-['DM_Sans',sans-serif]">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-[#38bdf8] opacity-70 animate-ping"></span>
              <span className="relative inline-flex rounded-full w-2 h-2 bg-[#38bdf8]"></span>
            </span>
            AI Interview Preparation Platform
          </div>

          {/* Heading */}
          <h1 className="font-['Syne',sans-serif] tracking-tight leading-[1.1] font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white m-0">
            Ace Every Interview
            <br className="hidden sm:block" />
            <span className="bg-[linear-gradient(100deg,#63b3ed,#06b6d4,#7c3aed)] bg-clip-text text-transparent sm:ml-2 lg:ml-0">
              With AI Precision.
            </span> 
          </h1>

          {/* Subtitle */}
          <p className="mt-6 w-full lg:max-w-xl text-slate-400 text-base sm:text-lg leading-relaxed font-['DM_Sans',sans-serif] font-light">
            Practice with an AI that thinks like your interviewer. Get brutal,
            honest feedback and personalized skill assessments — land the role
            you deserve, faster than you thought possible.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-4 w-full sm:w-auto">
            <Link to={'/command-center'} className="inline-flex justify-center items-center gap-2 px-6 py-3.5 rounded-xl bg-[#38bdf8] hover:bg-[#7dd3fc] text-[#03040a] font-['Syne',sans-serif] font-bold text-sm sm:text-base tracking-[0.03em] shadow-[0_4px_24px_rgba(99,179,237,0.35)] hover:shadow-[0_6px_32px_rgba(99,179,237,0.5)] transition-all duration-200">
              Start Practicing <span>→</span>
            </Link>
            <button className="inline-flex justify-center items-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white font-['DM_Sans',sans-serif] text-sm sm:text-base transition-all duration-200">
              ▶ Watch Demo (Not Working)
            </button>
          </div>

          {/* Pills */}
          <div className="mt-6 flex flex-wrap gap-3">
            {["No credit card", "Cancel anytime", "Free 7-day trial"].map(f => (
              <span key={f} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-400 text-xs sm:text-sm font-['DM_Sans',sans-serif]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] shrink-0" />
                {f}
              </span>
            ))}
          </div>

          {/* Stats Section Container */}
          <div className="mt-12 w-full flex flex-col sm:flex-row items-start sm:items-center gap-8 border-t border-white/10 pt-8">
            {/* Social proof */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="flex">
                {[10, 11, 12, 13].map((i, idx) => (
                  <img key={i} src={`https://i.pravatar.cc/80?img=${i}`} alt="user" className={`w-10 h-10 rounded-full border-2 border-[#03040a] object-cover ${idx !== 0 ? '-ml-3' : ''}`} />
                ))}
              </div>
              <p className="m-0 text-slate-400 text-sm font-['DM_Sans',sans-serif] leading-relaxed">
                <span className="text-white font-medium">7+ students</span> <br className="hidden sm:block" /> already preparing
              </p>
            </div>

            {/* Metrics */}
            <div className="flex flex-wrap gap-6 items-center">
              {[
                // { num: "94%", label: "Success Rate" },
                // { num: "1K+", label: "Questions" },
              ].map((s, i) => (
                <div key={s.num} className="flex items-center gap-6">
                  {i > 0 && <div className="w-px h-10 bg-white/10 hidden sm:block" />}
                  <div className="flex flex-col gap-1">
                    <span className="font-['Syne',sans-serif] bg-[linear-gradient(135deg,#63b3ed,#06b6d4)] bg-clip-text text-transparent text-2xl lg:text-3xl font-extrabold">
                      {s.num}
                    </span>
                    <span className="text-[10px] sm:text-xs text-slate-500 tracking-[0.08em] uppercase font-['DM_Sans',sans-serif]">
                      {s.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── RIGHT: Image Grid ── */}
        <div className="w-full lg:w-1/2 relative flex items-center justify-center min-h-125 lg:min-h-150 mt-10 lg:mt-0">
          <div className="absolute rounded-full w-88 sm:w-125 lg:w-150 h-88 sm:h-125 lg:h-150 border border-dashed border-[#38bdf8]/10 pointer-events-none animate-[spin_50s_linear_infinite]" />
          <div className="absolute rounded-full w-md sm:w-160 lg:w-200 h-112 sm:h-160 lg:h-200 border border-white/5 pointer-events-none animate-[spin_80s_linear_infinite_reverse]" />

          <div className="grid grid-cols-2 gap-4 sm:gap-6 relative z-10 w-full max-w-lg lg:max-w-xl">
            {images.map((img, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }} whileHover={{ y: i % 2 === 0 ? 5 : -10, transition: { duration: 0.2 } }}
                className={`relative rounded-2xl overflow-hidden cursor-pointer border border-white/10 bg-slate-900/50 shadow-[0_4px_24px_rgba(0,0,0,0.4)] transition-all duration-300 hover:border-[#38bdf8]/30 hover:shadow-[0_8px_40px_rgba(99,179,237,0.12)] ${i % 2 === 0 ? 'translate-y-6' : '-translate-y-6'}`}>
                <img src={img} alt={cardMeta[i].title} loading="lazy" className="w-full h-40 sm:h-56 lg:h-64 object-cover block" />
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full p-4 sm:p-5 bg-slate-900/40 ">
                  <span className="inline-block text-[10px] sm:text-xs font-bold tracking-widest uppercase text-[#38bdf8] bg-[#38bdf8]/15 px-2 py-1 rounded mb-2 font-['DM_Sans',sans-serif]">
                    {cardMeta[i].tag}
                  </span>
                  <div className="font-['Syne',sans-serif] font-bold text-sm sm:text-base text-white">
                    {cardMeta[i].title}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
    <Ticker/>
    </>
  );
}

function Ticker() {
  return (
    <>
      <div className="relative z-10 border-t border-white/[0.07] py-3.5 overflow-hidden bg-white/2">
        <div className="flex gap-12 w-max animate-[ticker_22s_linear_infinite]">
          {TICKER_ITEMS.map((item, i) => (
            <div 
              key={i} 
              className="text-[0.72rem] tracking-widest font-medium text-[rgba(180,195,230,0.55)] uppercase whitespace-nowrap flex items-center gap-4"
            >
              <span className="text-[#63b3ed] text-[0.5rem]">◆</span>
              {item}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function FeaturesSection() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden bg-cyan-950/10">
      {/* Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-violet-500/5 rounded-full blur-[100px] pointer-events-none" />


      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-24">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/20 text-[#38bdf8] text-xs font-bold tracking-widest uppercase mb-4 font-['DM_Sans',sans-serif]">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-[#38bdf8] opacity-70 animate-ping"></span>
              <span className="relative inline-flex rounded-full w-2 h-2 bg-[#38bdf8]"></span>
            </span>
            Everything You Need
          </div>
          <h2 className="font-['Syne',sans-serif] tracking-tight font-extrabold text-white text-3xl sm:text-4xl lg:text-5xl mb-4">
            Powerful Features to{" "}
            <span className="bg-[linear-gradient(100deg,#63b3ed,#06b6d4,#7c3aed)] bg-clip-text text-transparent">
              Crack Interviews
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed font-['DM_Sans',sans-serif] font-light">
            Everything you need to prepare smarter, practice better, and land your dream job — all in one place.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((f, idx) => (
            <FeatureCard key={idx} feature={f} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature: f }) {
  return (
    <div className="relative group h-full">
      {/* Zap corner */}
      <div className="absolute -top-3 -right-3 z-20 w-8 h-8 rounded-full border border-[#38bdf8]/30 flex items-center justify-center text-[13px] opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 shadow-[0_4px_16px_rgba(0,0,0,0.4)] transition-all duration-300">
        ⚡
      </div>

      <div className="relative h-full flex flex-col bg-white/5 border border-white/10 group-hover:border-[#38bdf8]/25 rounded-3xl p-6 lg:p-8 overflow-hidden cursor-pointer group-hover:-translate-y-2 group-hover:shadow-[0_12px_48px_rgba(99,179,237,0.08)] transition-all duration-500">

        {/* Hover gradient wash */}
        <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${f.accent}`} />

        {/* Ghost icon watermark */}
        <div className="absolute top-4 right-4 opacity-[0.03] group-hover:opacity-[0.06] text-7xl lg:text-8xl transition-opacity duration-500 pointer-events-none select-none">
          {f.icon}
        </div>

        {/* Bottom sweep */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#38bdf8]/40 to-transparent scale-x-0 group-hover:scale-x-100 origin-center transition-transform duration-500" />

        <div className="relative z-10 flex flex-col h-full">
          {/* Icon */}
          <div className="relative mb-6 inline-block self-start">
            <div className={`w-12 h-12 lg:w-14 lg:h-14 rounded-xl flex items-center justify-center text-2xl lg:text-3xl group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 ${f.iconBg} ${f.glow}`}>
              {f.icon}
            </div>
            <span className={`absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 ${f.dot} ${f.glow}`} />
          </div>

          {/* Title */}
          <h3 className="font-['Syne',sans-serif] font-bold text-white text-lg lg:text-xl m-0 mb-3 leading-snug">
            {f.title}
          </h3>

          {/* Tag */}
          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] lg:text-xs font-bold tracking-widest uppercase mb-4 self-start font-['DM_Sans',sans-serif] ${f.tagColor}`}>
            ✦ {f.tag}
          </div>

          {/* Description */}
          <p className="text-slate-400 text-sm lg:text-base leading-relaxed m-0 mb-8 font-['DM_Sans',sans-serif] font-light grow">
            {f.description}
          </p>

          {/* CTA */}
          <div className="mt-auto pt-4 border-t border-white/5">
            {f.comingSoon ? (
              <span className="flex items-center gap-2 text-slate-500 text-sm font-medium font-['DM_Sans',sans-serif]">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-600 animate-pulse" />
                Coming Soon
              </span>
            ) : (
              <button className="flex items-center gap-2 text-[#38bdf8] hover:text-[#7dd3fc] text-sm font-semibold bg-transparent border-none cursor-pointer p-0 font-['DM_Sans',sans-serif] group-hover:gap-3 transition-all duration-200">
                Explore Feature <span>→</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const Hero = () => {
  return (
    <div className="min-h-screen text-white font-['DM_Sans',sans-serif] overflow-x-hidden">
      <Navbar MainButtonText='Get Started' MainButtonRoute='/command-center' />
      <HeroSection />
      <FeaturesSection />
      <Footer />
    </div>
  );
};

export default Hero;