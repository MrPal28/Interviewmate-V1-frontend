
import '../styles/index.css';

const LoadingScreen = () => {
  return (
      <div className="relative w-full h-screen bg-neutral-950 overflow-hidden flex flex-col items-center justify-center font-mono selection:bg-cyan-500 selection:text-black">
        <div className="absolute inset-0 z-0 opacity-20"></div>
        <div className="absolute z-0 w-64 h-64 bg-cyan-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="relative z-10 flex flex-col items-center justify-center space-y-8">
          <div className="relative w-32 h-32 flex items-center justify-center">
            <div className="absolute inset-0 border border-cyan-500/30 rounded-full w-full h-full animate-spin-slow border-t-transparent border-l-transparent"></div>
            <div className="absolute inset-2 border border-sky-400/20 rounded-full w-[calc(100%-16px)] h-[calc(100%-16px)] animate-spin-slow flex items-center justify-center" style={{ animationDirection: 'reverse', animationDuration: '5s' }}></div>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"strokeLinecap="round" strokeLinejoin="round"className="w-16 h-16 text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] relative z-20"xmlns="http://www.w3.org/2000/svg">
              <path d="M17.5 19C19.9853 19 22 16.9853 22 14.5C22 12.132 20.177 10.244 17.819 10.034C17.653 6.645 14.832 4 11.5 4C8.618 4 6.126 6.008 5.434 8.718C2.923 9.294 1 11.666 1 14.5C1 17.5376 3.46243 20 6.5 20H17.5" />
            </svg>
            <div className="absolute inset-0 overflow-hidden rounded-full opacity-50">
               <div className="absolute w-full h-1 bg-white shadow-[0_0_10px_white] animate-scan"></div>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <h2 className="text-xl font-bold text-cyan-400 tracking-[0.3em] uppercase animate-pulse">
              System Loading...
            </h2>
            <div className="w-48 h-1 bg-slate-800 rounded-full overflow-hidden mt-2">
              <div className="h-full bg-linear-to-r from-cyan-500 to-blue-500 w-1/2 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
            </div>
            <p className="text-xs text-slate-400 mt-1">Initializing Interview Mate</p>
          </div>
        </div>
      </div>
  );
};
export default LoadingScreen;