
import Navbar from "../layout/NavBar";
import { useNavigate } from "react-router-dom";

const InterviewLandingPage = () => {
    const navigate = useNavigate();

    return (
        <>
            <Navbar MainButtonText={'Back'} MainButtonRoute={'/command-center'} />
            
            {/* Added relative, overflow-hidden, and responsive padding (px-6 md:px-16) */}
            <div className="relative min-h-screen flex items-center justify-center px-6 md:px-16 py-12 font-sans overflow-hidden">
                
                {/* Background Blurs - Added pointer-events-none to prevent click blocking */}
                <div className="absolute top-[5%] left-[-5%] w-75 h-75 md:w-125 md:h-125 bg-indigo-900/20 rounded-full blur-[100px] pointer-events-none" style={{ willChange: "transform" }} />
                <div className="absolute bottom-[1%] right-[15%] w-75 h-75 md:w-150 md:h-150 bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" style={{ willChange: "transform" }} />
                <div className="absolute top-[3%] right-[5%] w-62 h-75 md:w-100 md:h-125 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" style={{ willChange: "transform" }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-75 h-75 md:w-md md:h-112 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" style={{ willChange: "transform" }} />

                {/* Card Container - Added relative z-10 to stay above backgrounds */}
                <div className="relative z-10 flex flex-col md:flex-row gap-6 md:gap-8 w-full max-w-5xl">
                    
                    {/* --- CARD 1: Fuchsia / Pink Theme --- */}
                    <div className="flex-1 bg-slate-900 rounded-2xl p-6 md:p-8 border border-fuchsia-500/30 shadow-[0_0_30px_rgba(217,70,239,0.1)] hover:shadow-[0_0_40px_rgba(217,70,239,0.25)] transition-all duration-300 flex flex-col relative overflow-hidden group">
                        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-fuchsia-600/20 blur-3xl group-hover:bg-fuchsia-600/30 transition-all pointer-events-none"></div>
                        
                        <div className="relative z-10 flex-1 flex flex-col">
                            <h3 className="text-2xl md:text-3xl font-bold bg-linear-to-r from-fuchsia-400 to-pink-600 bg-clip-text text-transparent mb-3 md:mb-4">
                                Interview History
                            </h3>
                            <p className="text-sm md:text-base text-slate-400 mb-6 md:mb-8 border-b border-slate-800 pb-6 flex-1">
                                Perfect for reviewing past performance and tracking your cosmic journey.
                            </p>
                            <button 
                                onClick={() => navigate('/interview-report-history')} 
                                className="w-full py-3 md:py-3.5 rounded-lg bg-linear-to-r from-fuchsia-600 to-pink-600 text-white font-semibold hover:from-fuchsia-500 hover:to-pink-500 transition-all shadow-[0_0_15px_rgba(217,70,239,0.4)] active:scale-[0.98]"
                            >
                                View History
                            </button>
                        </div>
                    </div>

                    {/* --- CARD 2: Cyan / Blue Theme --- */}
                    <div className="flex-1 bg-slate-900 rounded-2xl p-6 md:p-8 border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.1)] hover:shadow-[0_0_40px_rgba(6,182,212,0.25)] transition-all duration-300 flex flex-col relative overflow-hidden group">
                        <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-32 h-32 rounded-full bg-cyan-600/20 blur-3xl group-hover:bg-cyan-600/30 transition-all pointer-events-none"></div>
                        
                        <div className="relative z-10 flex-1 flex flex-col">
                            <h3 className="text-2xl md:text-3xl font-bold bg-linear-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent mb-3 md:mb-4">
                                New Mock Interview
                            </h3>
                            <p className="text-sm md:text-base text-slate-400 mb-6 md:mb-8 border-b border-slate-800 pb-6 flex-1">
                                Advanced capabilities for deep space exploration and heavy workloads.
                            </p>
                            <button 
                                onClick={() => navigate('/interview-system-check')} 
                                className="w-full py-3 md:py-3.5 rounded-lg bg-linear-to-r from-cyan-600 to-blue-600 text-white font-semibold hover:from-cyan-500 hover:to-blue-500 transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)] active:scale-[0.98]"
                            >
                                Start Interview
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
};

export default InterviewLandingPage;