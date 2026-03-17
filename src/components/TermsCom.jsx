import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
const TermsCom = () => {
    const navigate = useNavigate();

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md p-4 sm:p-6 transition-all duration-300">
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-fuchsia-600/10 rounded-full blur-[120px]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150" />
            </div>
            {/* Modal Content Card */}
            <div className="relative w-full max-w-2xl max-h-[90vh] sm:max-h-[85vh] flex flex-col bg-slate-950 rounded-2xl sm:rounded-3xl shadow-[0_0_50px_-12px_rgba(168,85,247,0.25)] border border-slate-700/50 overflow-hidden">

                {/* Colorful Top Accent Line */}
                <div className="absolute top-0 left-0 w-full h-1.5 bg-linear-to-r from-cyan-400 via-purple-500 to-pink-500"></div>

                {/* Header */}
                <div className="px-6 py-5 sm:px-8 sm:py-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/80">
                    <h2 className="text-2xl sm:text-3xl font-extrabold bg-clip-text text-transparent bg-linear-to-r from-cyan-400 via-purple-400 to-pink-400">
                        Interview Terms & Conditions
                    </h2>
                </div>

                {/* Scrollable Body */}
                <div className="px-6 py-5 sm:px-8 sm:py-6 overflow-y-auto text-slate-300 space-y-6 no-scrollbar">

                    <div className="space-y-2">
                        <p className="text-xs font-bold text-pink-400/80 uppercase tracking-wider">
                            Last updated: March 16, 2026
                        </p>
                        <p className="leading-relaxed text-slate-200 text-sm sm:text-base">
                            Welcome to InterviewMate By clicking "I Accept," you agree to be bound by the following terms. Please read them carefully <span className="text-slate-500 italic">(or just scroll really fast, we've all been there)</span>.
                        </p>
                    </div>

                    {/* Term 1 Card */}
                    <div className="p-5 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:border-cyan-500/40 hover:bg-slate-800/60 transition-all duration-300">
                        <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-3">
                            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-cyan-500/20 text-cyan-400 text-sm">1</span>
                            Interview Preparation
                        </h3>
                        <p className="text-sm leading-relaxed text-slate-400 pl-10">
                            Ensure you are in a quiet environment with a stable internet connection before starting the interview.
                            Use a laptop or desktop device with a working camera and microphone. Close all unnecessary applications
                            and avoid interruptions during the interview session.
                        </p>
                    </div>

                    {/* Term 2 Card */}
                    <div className="p-5 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:border-pink-500/40 hover:bg-slate-800/60 transition-all duration-300">
                        <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-3">
                            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-pink-500/20 text-pink-400 text-sm">2</span>
                            Camera & Identity Verification
                        </h3>
                        <p className="text-sm leading-relaxed text-slate-400 pl-10">
                            During the interview process, your camera may be used to capture images periodically.
                            These images are used solely for identity verification and to ensure the integrity of
                            the interview process.
                        </p>
                    </div>

                    {/* Term 3 Card */}
                    <div className="p-5 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:border-purple-500/40 hover:bg-slate-800/60 transition-all duration-300">
                        <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-3">
                            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-purple-500/20 text-purple-400 text-sm">3</span>
                            Privacy & Data Usage
                        </h3>
                        <p className="text-sm leading-relaxed text-slate-400 pl-10">
                            All captured images and related data are stored securely and used only for interview monitoring
                            and evaluation purposes. We do not share this data with any third parties.
                        </p>
                    </div>

                    {/* Term 4 Card */}
                    <div className="p-5 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:border-green-500/40 hover:bg-slate-800/60 transition-all duration-300">
                        <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-3">
                            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-green-500/20 text-green-400 text-sm">4</span>
                            Data Deletion Policy
                        </h3>
                        <p className="text-sm leading-relaxed text-slate-400 pl-10">
                            After the interview process is completed and evaluated, all captured images and temporary
                            monitoring data will be permanently deleted from our systems to protect your privacy.
                        </p>
                    </div>

                    {/* Term 5 Card */}
                    <div className="p-5 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:border-yellow-500/40 hover:bg-slate-800/60 transition-all duration-300">
                        <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-3">
                            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-yellow-500/20 text-yellow-400 text-sm">5</span>
                            Interview Rules
                        </h3>
                        <p className="text-sm leading-relaxed text-slate-400 pl-10">
                            Do not switch tabs, minimize the interview window, or attempt to use external assistance during the session.
                            Any suspicious activity may result in the interview being flagged or terminated.
                        </p>
                    </div>
                </div>

                {/* Footer / Actions */}
                <div className="px-6 py-5 sm:px-8 sm:py-6 border-t border-slate-800 bg-slate-900/80 flex flex-col-reverse sm:flex-row justify-end gap-3 sm:gap-4">
                    <button
                        onClick={() => (navigate('/interview-room'))}
                        className="w-full sm:w-auto px-6 py-3 rounded-xl text-slate-300 font-semibold hover:text-white hover:bg-slate-800 focus:ring-2 focus:ring-slate-700 transition-colors duration-200"
                    >
                        Decline
                    </button>
                    <button
                        onClick={() => (navigate('/interview-Configuration'))}
                        className="w-full sm:w-auto px-6 py-3 rounded-xl text-white font-bold bg-linear-to-r from-cyan-500 via-purple-500 to-pink-500 hover:from-cyan-400 hover:via-purple-400 hover:to-pink-400 shadow-[0_0_20px_-5px_rgba(168,85,247,0.4)] transform hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-900"
                    >
                        I Accept
                    </button>
                </div>

            </div>
        </div>
    );
};

export default TermsCom;