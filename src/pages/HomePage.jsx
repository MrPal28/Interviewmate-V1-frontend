
import { Sparkles, Zap } from "lucide-react";
import Ai from "/assets/images/Ai.jpg";
import Business from "/assets/images/Business.jpg";
import coding from "/assets/images/coding.jpg";
import interview from "/assets/images/interview.jpg";
import { motion } from "framer-motion";
import Navbar from "../layout/NavBar";
import Footer from "../layout/Footer";
import { Link } from "react-router-dom";
import { ArrowRight, Play, Brain, Bot, FileSearch, Code2, Terminal, Briefcase } from "lucide-react";

const images = [Ai, Business, coding, interview];
const features = [
  {
    title: "Resume Builder",
    description:
      "Create resumes that stand out and open doors to your career goals.",
    icon: Brain,
  },
  {
    title: "AI-Powered Mock Interviews",
    description:
      "Practice real interview scenarios with AI feedback on answers, tone, and confidence.",
    icon: Bot,
  },
  {
    title: "Resume Analyzer",
    description:
      "Upload your resume and get instant AI suggestions to improve ATS score and content.",
    icon: FileSearch,
  },
  {
    title: "Coding Practice",
    description:
      "Solve curated coding problems from beginner to advanced interview levels.",
    icon: Code2,
  },
  {
    title: "Code Editor & Runner",
    description:
      "Write, compile, and run code directly in the browser with multiple languages.",
    icon: Terminal,
  },
  {
    title: "Resume Based Job Matching (Coming Soon)",
    description:
      "AI matches your resume with suitable job roles and required skill gaps.",
    icon: Briefcase,
  },
];

const Hero = () => {
  return (
    <>
      <Navbar MainButtonText='Get Started' MainButtonRoute='/command-center' />
      <div className="relative min-h-screen bg-linear-to-br from-blue-800/10 to-purple-800/10 pt-28 text-white overflow-hidden selection:bg-indigo-500/30">

        <div
          className="absolute top-[-10%] left-[-10%] w-125 h-125 bg-indigo-600/20 rounded-full blur-[100px]"
          style={{ willChange: "transform" }}
        />
        <div
          className="absolute bottom-[-10%] right-[-10%] w-150 h-150 bg-cyan-600/10 rounded-full blur-[100px]"
          style={{ willChange: "transform" }}
        />
        <div
          className="absolute top-1/4 right-[-12%] w-100 h-175
             bg-indigo-500/10 rounded-full blur-[130px]"
          style={{ willChange: "transform" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
             w-md h-112 bg-purple-600/10 rounded-full blur-[140px]"
          style={{ willChange: "transform" }}
        />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-size-[50px_50px] mask-[radial-gradient(ellipse_at_center,black_40%,transparent_100%)] pointer-events-none" />
        <main className="relative z-10 max-w-7xl mx-auto px-6 pt-12 pb-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              style={{ willChange: "opacity, transform" }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-900/30 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500" />
                </span>
                Build With Love ❤️
              </div>

              <h1 className="text-2xl md:text-6xl font-bold leading-[1.1] tracking-tight">
                Prepare Smarter Ace Your Interview with AI 🤖 <br />
                <span className="bg-linear-to-r from-indigo-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent bg-size-[200%_auto] animate-[gradient_5s_linear_infinite]">
                  Limits End Where Vision Begins.
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-lg text-gray-400 leading-relaxed">
                Transform your interview preparation with AI-powered practice sessions, personalized feedback, and comprehensive skill assessments.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                
                <Link to="/command-center" className="group relative px-8 py-3.5 rounded-xl bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-all active:scale-95">
                  <span className="flex items-center gap-2">
                    Explore
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>

                <button className="px-8 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition-colors flex items-center gap-2">
                  <Play size={18} fill="currentColor" /> Demo Interview
                </button>
              </div>

              <div className="mt-10 flex items-center gap-4 text-sm text-gray-500">
                <div className="flex -space-x-3">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full border-2 border-black bg-gray-800 flex items-center justify-center overflow-hidden"
                    >
                      <img
                        src={`https://i.pravatar.cc/100?img=${i + 10}`}
                        alt="user"
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
                <p>Trusted by 10+ Students </p>
              </div>
            </motion.div>

            <div className="relative hidden lg:flex h-125 w-full items-center justify-center perspective-1000">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-100 h-100 border border-white/5 rounded-full pointer-events-none" />
              <div
                className="absolute top-1/2 left-1/2 w-140 h-140 border border-white/5 rounded-full border-dashed animate-[spin_60s_linear_infinite] pointer-events-none"
                style={{ marginLeft: "-275px", marginTop: "-275px", willChange: "transform" }}
              />

              <div className="grid grid-cols-2 gap-5 h-full relative z-10 p-4 items-center">
                {images.map((img, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: i * 0.1,
                      ease: "easeOut",
                    }}
                    className={`relative rounded-2xl overflow-hidden border border-white/10 shadow-lg bg-gray-900/50 group ${i % 2 === 0 ? "translate-y-8" : "-translate-y-8"}`}
                    whileHover={{ y: i % 2 === 0 ? 25 : -15, transition: { duration: 0.2 } }}
                    style={{ willChange: "transform" }}>

                    <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity" />
                    <img src={img} alt="img" className="w-full h-44 object-cover" loading="lazy" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </main>

        <section className="relative py-28 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-20 left-10 w-96 h-96 bg-indigo-500 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-10 w-80 h-80 bg-cyan-500 rounded-full blur-3xl animate-pulse" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto pt-10 px-6">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-bold">
                Powerful Features to{" "}
                <span className="text-indigo-500">Crack Interviews</span>
              </h2>
              <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                Everything you need to prepare smarter, practice better, and land your dream job.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <div key={index} className="group relative transition-all duration-700">
                    <div className="relative bg-neutral-900/80 border border-white/10 rounded-3xl p-8 overflow-hidden 
                            shadow-lg hover:shadow-indigo-500/20 transform hover:-translate-y-3 hover:rotate-1 transition-all duration-500">

                      <div className="absolute inset-0 bg-linear-to-br from-indigo-600/20 to-cyan-600/20 
                              opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      <div className="absolute top-6 right-6 opacity-10">
                        <Icon size={80} />
                      </div>

                      <div className="relative z-10">
                        <div className="relative mb-6">
                          <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center
                                  group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                            <Icon className="text-white" size={28} />
                          </div>

                          <div className="absolute -top-2 -right-2 w-5 h-5 bg-indigo-500 rounded-full
                                  opacity-0 group-hover:opacity-100 transition" />
                        </div>

                        <h3 className="text-lg font-semibold mb-2">
                          {feature.title}
                        </h3>

                        <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full 
                                bg-indigo-600/20 text-indigo-400 text-xs font-semibold mb-4">
                          <Sparkles size={12} />
                          AI Powered
                        </div>

                        <p className="text-sm text-gray-400 leading-relaxed mb-6">
                          {feature.description}
                        </p>

                        <button className="flex items-center gap-2 text-indigo-400 font-semibold
                                   group-hover:text-indigo-300 transition">
                          Explore Feature
                          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>

                      <div className="absolute bottom-0 left-0 w-full h-px 
                              bg-linear-to-r from-transparent via-indigo-500/50 to-transparent
                              scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                    </div>

                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-indigo-600 rounded-full
                            opacity-0 group-hover:opacity-100 flex items-center justify-center
                            transition-all duration-300 shadow-lg">
                      <Zap size={14} className="text-white animate-pulse" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
        <div className="absolute bottom-0 w-full h-px bg-linear-to-r from-transparent via-indigo-500/40 to-transparent" />
      </div>
      <Footer />
    </>
  );
};

export default Hero;