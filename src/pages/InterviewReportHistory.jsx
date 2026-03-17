
import { interviewUserReport } from "../services/InterviewService";
import { useState, useEffect } from "react";
import Navbar from "../layout/NavBar";

function InterviewReportHistory() {
    const [reports, setReports] = useState([]);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const response = await interviewUserReport();
                console.log("Raw response from service:", response);

                let reportsArray = [];
                if (Array.isArray(response)) {
                    reportsArray = response;
                } else if (response && Array.isArray(response.data)) {
                    reportsArray = response.data;
                } else if (typeof response === "string") {
                    reportsArray = JSON.parse(response);
                }

                setReports(reportsArray);
            } catch (error) {
                console.error("Failed to fetch reports:", error);
                setReports([]);
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, []);

    const getScoreColor = (score) => {
        if (score >= 80) return "text-emerald-400";
        if (score >= 60) return "text-amber-400";
        return "text-rose-400";
    };

    if (loading) {
        return (
            <div className="h-screen flex items-center justify-center bg-slate-950">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-slate-400 font-medium tracking-wide animate-pulse">Loading Reports...</p>
                </div>
            </div>
        );
    }

    if (!reports || !Array.isArray(reports) || reports.length === 0) {
        return (
            <div className="h-screen flex items-center justify-center text-slate-400 text-lg font-medium">
                <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl text-center shadow-lg">
                    <p>No interview reports found.</p>
                    <p className="text-sm text-slate-500 mt-2">Complete an interview to see your history here.</p>
                </div>
            </div>
        );
    }

    const selectedReport = reports[selectedIndex];

    return (
        <>
            <Navbar MainButtonText={'Back'} MainButtonRoute={'/interview-room'} />
            <div className="relative min-h-screen w-full  text-slate-200 font-sans selection:bg-indigo-500/30 overflow-x-hidden">
                {/* --- Modern Background Elements --- */}
                <div className="fixed inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-fuchsia-600/10 rounded-full blur-[120px]" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150" />
                </div>

                <div className="relative z-10 flex flex-col lg:flex-row h-screen pt-16">

                    {/* --- Sidebar: Session List --- */}
                    <aside className="w-full lg:w-90 shrink-0 flex flex-col border-b lg:border-b-0 lg:border-r border-white/5 bg-white/2 backdrop-blur-2xl">
                        <div className="p-6">
                            <h1 className="text-3xl font-bold bg-linear-to-br from-white to-slate-300 bg-clip-text text-transparent">
                                Reports
                            </h1>
                            <p className="text-xs text-slate-400 font-medium uppercase tracking-widest mt-1">Assessment History</p>
                        </div>

                        <div className="flex flex-row lg:flex-col gap-3 px-4 pb-6 overflow-x-auto lg:overflow-y-auto no-scrollbar">
                            {reports.map((report, index) => {
                                const isActive = selectedIndex === index;
                                return (
                                    <button
                                        key={report.sessionId || index}
                                        onClick={() => setSelectedIndex(index)}
                                        className={`relative snap-start shrink-0 min-w-40 lg:min-w-0 p-4 rounded-2xl transition-all duration-300 group
                                        ${isActive
                                                ? "bg-white/8 border-white/10 shadow-2xl shadow-indigo-500/10"
                                                : "hover:bg-white/4 border-transparent"
                                            } border`}
                                    >
                                        <div className="flex justify-between items-center">
                                            <div className="flex flex-col text-left">
                                                <span className={`text-xs font-bold uppercase transition-colors ${isActive ? "text-indigo-400" : "text-slate-500 group-hover:text-slate-300"}`}>
                                                    Session {index + 1}
                                                </span>
                                                <span className="text-xs text-slate-500 mt-1">{report.date || 'Recent'}</span>
                                            </div>
                                            <div className={`text-lg font-black ${getScoreColor(report.overallScore)} opacity-80`}>
                                                {report.overallScore}
                                            </div>
                                        </div>
                                        {isActive && (
                                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-indigo-500 rounded-full hidden lg:block" />
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </aside>

                    {/* --- Main Content Area --- */}
                    <main className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12 space-y-8 no-scrollbar scroll-smooth">
                        <div className="max-w-8xl mx-auto space-y-8 pb-20">

                            {/* Metrics Grid */}
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                                {/* Score Card */}
                                <div className="lg:col-span-4 bg-white/3 border border-white/10 backdrop-blur-md rounded-3xl p-8 flex flex-col items-center justify-center relative overflow-hidden group">
                                    <div className="absolute inset-0 bg-linear-to-br from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <h3 className="text-slate-400 text-sm font-semibold uppercase tracking-tighter mb-4">Performance Score</h3>
                                    <div className={`relative text-7xl font-black tracking-tighter ${getScoreColor(selectedReport.overallScore)}`}>
                                        {selectedReport.overallScore}
                                        <span className="text-4xl text-slate-600 ml-1">/100</span>
                                    </div>
                                </div>

                                {/* Feedback Cards */}
                                <div className="lg:col-span-8 grid grid-cols-1 gap-4">
                                    <div className="bg-white/3 border border-white/10 backdrop-blur-md rounded-2xl p-6 hover:bg-white/5 transition-colors">
                                        <div className="flex items-center gap-2 mb-3">
                                            <div className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-400">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                            </div>
                                            <h3 className="text-indigo-300 font-bold text-sm uppercase tracking-wider">Behavioral Insights</h3>
                                        </div>
                                        <p className="text-slate-300 leading-relaxed text-[15px]">
                                            {selectedReport.behavioralImprovement || "Your confidence was steady, but consider refining your pacing."}
                                        </p>
                                    </div>

                                    <div className="bg-white/3 border border-white/10 backdrop-blur-md rounded-2xl p-6 hover:bg-white/5 transition-colors">
                                        <div className="flex items-center gap-2 mb-3">
                                            <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                            </div>
                                            <h3 className="text-emerald-300 font-bold text-sm uppercase tracking-wider">Key Growth Areas</h3>
                                        </div>
                                        <p className="text-slate-300 leading-relaxed text-[15px]">
                                            {selectedReport.improvementSuggestion || "Focus on elaborating more on your technical implementation details."}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* --- Transcript Section --- */}
                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-xl pl-2 font-bold text-white flex items-center gap-3">
                                        Review Transcript
                                        <span className="px-2 py-0.5 rounded-md bg-white/5 text-[10px] text-slate-500 border border-white/5">
                                            {selectedReport.questionAndAnswer?.length} QUESTIONS
                                        </span>
                                    </h2>
                                    <div className="h-px flex-1 bg-linear-to-r from-white/10 to-transparent ml-6" />
                                </div>

                                <div className="grid grid-cols-1 gap-8">
                                    {selectedReport.questionAndAnswer?.map((qa, i) => (
                                        <div key={i} className="group relative">
                                            <div className="flex flex-col space-y-4">
                                                {/* Question Header */}
                                                <div className="flex gap-4 items-start">
                                                    <span className="text-4xl font-black text-white group-hover:text-indigo-200 transition-colors italic">
                                                        {(i + 1).toString().padStart(2, '0')}
                                                    </span>
                                                    <p className="text-lg font-medium text-slate-200 pt-2 leading-snug">
                                                        {qa.question}
                                                    </p>
                                                </div>

                                                {/* Side-by-Side Content */}
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-0 md:ml-12">
                                                    <div className="p-5 rounded-2xl bg-white/2 border border-white/5 space-y-2">
                                                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Your Response</span>
                                                        <p className="text-sm text-slate-300 leading-relaxed italic">"{qa.answer}"</p>
                                                    </div>
                                                    <div className="p-5 rounded-2xl bg-indigo-500/3 border border-indigo-500/10 space-y-2">
                                                        <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Model Answer</span>
                                                        <p className="text-sm text-indigo-100/80 leading-relaxed">{qa.actualQuestionAnswer}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </main>
                </div>
            </div>
        </>
    );
};

export default InterviewReportHistory;