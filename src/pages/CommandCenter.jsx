
import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Brain, Bot, FileSearch, Terminal, Briefcase } from 'lucide-react';
import Navbar from '../layout/NavBar';
import { useNavigate } from "react-router-dom";

function CommandCenter() {
    const [activeIndex, setActiveIndex] = useState(0);
    const scrollLock = useRef(false);
    const navigate = useNavigate();

    const cards = [
        {
            id: 1,
            title: 'RESUME BUILDER',
            subtitle: 'SMART RESUME CREATION',
            description: 'Resumes designed to land interviews.',
            color: '#3b82f6',
            shadow: 'shadow-blue-500/20',
            page: '/resume-builder',
            icon: <Brain size={48} />
        },
        {
            id: 2,
            title: 'AI-POWERED MOCK INTERVIEWS',
            subtitle: 'INTERVIEW SIMULATION',
            description: 'Boost confidence with smart interview practice.',
            color: '#a855f7',
            shadow: 'shadow-purple-500/20',
            page: '/interview-system-check',
            icon: <Bot size={48} />
        },
        {
            id: 3,
            title: 'RESUME ANALYZER',
            subtitle: 'AI RESUME INSIGHTS',
            description: 'Smart AI tips to boost your resume.',
            color: '#ec4899',
            shadow: 'shadow-pink-500/20',
            page: '/resume-analyzer',
            icon: <FileSearch size={48} />
        },
        {
            id: 4,
            title: 'CODING PRACTICE',
            subtitle: 'SKILL DEVELOPMENT',
            description: 'Coding practice, from beginner to pro.',
            color: '#10b981',
            shadow: 'shadow-emerald-500/20',
            page: '/coding-problem-list',
            icon: <Terminal size={48} />
        },
        {
            id: 5,
            title: 'RESUME BASED JOB MATCHING (COMING SOON)',
            subtitle: 'CAREER RECOMMENDATION',
            description: 'Connects your resume to careers.',
            color: '#f59e0b',
            shadow: 'shadow-amber-500/20',
            page: '/xxxx',
            icon: <Briefcase size={48} />
        }
    ];

    const handlePrev = () => {
        setActiveIndex((prev) => (prev === 0 ? cards.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setActiveIndex((prev) => (prev === cards.length - 1 ? 0 : prev + 1));
    }

    useEffect(() => {
        const handleWheel = (e) => {
            if (scrollLock.current) return;
            scrollLock.current = true;
            if (e.deltaY > 0) {

                setActiveIndex((prev) =>
                    prev === cards.length - 1 ? 0 : prev + 1
                );
            } else {

                setActiveIndex((prev) =>
                    prev === 0 ? cards.length - 1 : prev - 1
                );
            }
            setTimeout(() => {
                scrollLock.current = false;
            }, 400);
        };

        window.addEventListener("wheel", handleWheel, { passive: true });

        return () => {
            window.removeEventListener("wheel", handleWheel);
        };
    }, [cards.length]);

    const getCardPosition = (index) => {
        const diff = index - activeIndex;
        if (diff === 0) return 0;
        if (diff > 0) return diff > cards.length / 2 ? diff - cards.length : diff;
        return diff < -cards.length / 2 ? diff + cards.length : diff;
    };

    return (
        <>
            <Navbar MainButtonText="Profile" MainButtonRoute="/profile" SubButtonText='Home' SubButtonRoute='/' />
            <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-4 pt-20 overflow-hidden relative selection:bg-white/20">
                <div className="absolute top-[-10%] left-[-10%] w-125 h-125 bg-indigo-600/20 rounded-full blur-[100px]" style={{ willChange: "transform" }} />
                <div className="absolute bottom-[10%] right-[-5%] w-150 h-150 bg-cyan-600/10 rounded-full blur-[100px]" style={{ willChange: "transform" }} />
                <div className="absolute top-1/4 right-[-12%] w-100 h-175 bg-indigo-500/10 rounded-full blur-[130px]" style={{ willChange: "transform" }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-md h-112 bg-purple-600/10 rounded-full blur-[140px]" style={{ willChange: "transform" }} />

                <div
                    className="absolute inset-0 z-0 opacity-20 pointer-events-none"
                    style={{
                        backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
                        backgroundSize: '40px 40px'
                    }} />

                <div
                    className="absolute inset-0 z-0 transition-colors duration-1000 ease-in-out"
                    style={{
                        background: `radial-gradient(circle at 50% 50%, ${cards[activeIndex].color}15 0%, transparent 60%)`
                    }} />

                <div className="w-full max-w-6xl relative z-10">
                    <div className="text-center mb-16 relative">
                        <div className="inline-block relative">
                            <h1 className="text-3xl font-black text-transparent bg-clip-text bg-linear-to-b from-white to-slate-400 mb-2 tracking-tighter">
                                COMMAND CENTER
                            </h1>
                            <div className="h-1 w-full bg-linear-to-r from-transparent via-slate-500 to-transparent opacity-50" />
                        </div>
                        <p className="text-slate-500 font-mono text-xs tracking-[0.3em] mt-3 uppercase">
                            Next Gen Ui Desing by Interview Mate
                        </p>
                    </div>

                    <div className="relative h-72 flex items-center justify-center perspective-1000">

                        {cards.map((card, index) => {
                            const position = getCardPosition(index);
                            const isCenter = position === 0;
                            const distance = Math.abs(position);

                            const rotateY = position * 25;
                            const translateX = position * 360;
                            const scale = isCenter ? 1 : Math.max(0.7, 1 - distance * 0.15);
                            const opacity = isCenter ? 1 : Math.max(0.2, 0.6 - distance * 0.2);
                            const zIndex = 100 - Math.abs(position);

                            return (
                                <button
                                    key={card.id}
                                    className="absolute w-72 h-94 transition-all duration-700 cubic-bezier(0.25, 0.8, 0.25, 1)"
                                    onClick={() => (navigate(card.page))}
                                    style={{
                                        transform: `translateX(${translateX}px) rotateY(${rotateY}deg) scale(${scale})`,
                                        opacity: opacity,
                                        zIndex: zIndex,
                                        transformStyle: 'preserve-3d'
                                    }}>

                                    <div
                                        className={`w-full h-full rounded-xl relative overflow-hidden group cursor-pointer backdrop-blur-xl border transition-all duration-500`}
                                        style={{
                                            backgroundColor: 'rgba(10, 10, 10, 0.6)',
                                            borderColor: isCenter ? card.color : 'rgba(255,255,255,0.1)',
                                            boxShadow: isCenter
                                                ? `0 0 50px -12px ${card.color}40, inset 0 0 20px -10px ${card.color}20`
                                                : 'none'
                                        }}>

                                        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-[80px] opacity-20 transition-all duration-500 group-hover:opacity-40" style={{ background: card.color }} />
                                        <div className="relative z-10 h-full p-8 flex flex-col justify-between">

                                            <div className="flex justify-between items-start">
                                                <div
                                                    className="p-3 rounded-lg border border-white/10 bg-white/5 text-white transition-all duration-300 group-hover:scale-110"
                                                    style={{ color: isCenter ? card.color : 'white' }}>
                                                    {card.icon}
                                                </div>
                                                <span className="font-mono text-xs text-slate-500 opacity-60">
                                                    MOD_0{card.id}
                                                </span>
                                            </div>
                                            <div className="w-full h-px bg-linear-to-r from-transparent via-white/20 to-transparent my-4" />
                                            <div>
                                                <h3
                                                    className="text-xs font-bold tracking-widest text-slate-400 mb-1"
                                                    style={{ color: isCenter ? card.color : undefined }}>
                                                    {card.subtitle}
                                                </h3>
                                                <h2 className="text-xl font-bold text-white mb-4 tracking-tight">
                                                    {card.title}
                                                </h2>
                                                <p className="text-xs text-slate-400 leading-relaxed border-l-2 border-white/10 pl-3">
                                                    {card.description}
                                                </p>
                                            </div>

                                            <div className="absolute top-0 left-0 w-full h-full pointer-events-none p-4">
                                                <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-white/40" />
                                                <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-white/40" />
                                                <div className="absolute bottom-4 right-4 w-12 h-px bg-white/20" />
                                            </div>
                                        </div>

                                        <div className="absolute inset-0 bg-linear-to-b from-transparent via-white/5 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out pointer-events-none" />
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    <div className="flex justify-center items-center gap-12 mt-20">
                        <button
                            onClick={handlePrev}
                            className="group relative p-4 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-all active:scale-95">
                            <ChevronLeft className="text-slate-300 group-hover:text-white" size={24} />
                            <div className="absolute inset-0 rounded-full blur-md bg-white/0 group-hover:bg-white/10 transition-all" />
                        </button>

                        <div className="flex items-end gap-1 h-8">
                            {cards.map((c, index) => (
                                <div
                                    key={index}
                                    className={`w-1 transition-all duration-500 rounded-t-sm ${index === activeIndex ? 'h-full shadow-[0_0_10px_currentColor]' : 'h-2 bg-slate-800'}`}
                                    style={{
                                        backgroundColor: index === activeIndex ? c.color : undefined,
                                        color: c.color
                                    }} />
                            ))}
                        </div>
                        <button
                            onClick={handleNext}
                            className="group relative p-4 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-all active:scale-95">
                            <ChevronRight className="text-slate-300 group-hover:text-white" size={24} />
                            <div className="absolute inset-0 rounded-full blur-md bg-white/0 group-hover:bg-white/10 transition-all" />
                        </button>
                    </div>
                    <div className="text-center mt-8">
                        <span className="font-mono text-xs text-slate-600">“The hub of your success journey.”</span>
                    </div>
                </div>
            </div>
        </>
    );
}
export default CommandCenter;