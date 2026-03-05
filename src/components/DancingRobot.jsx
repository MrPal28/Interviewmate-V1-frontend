
export default function DancingRobot({ message = "Hi I'm Circuit" }) {
  return (
    <div className="group min-h-screen w-full flex items-center justify-center overflow-hidden relative font-sans selection:bg-cyan-500/20">
      {/* --- SPACE BACKGROUND ELEMENTS --- */}
      {/* Cosmic Glow (Backlight) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      {/* Stars Layer */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-20 w-1 h-1 bg-white rounded-full animate-pulse" />
        <div className="absolute top-1/3 left-10 w-0.5 h-0.5 bg-white rounded-full opacity-50" />
        <div className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-slate-200 rounded-full animate-pulse duration-700" />
        <div className="absolute top-10 right-10 w-1.5 h-1.5 bg-white rounded-full animate-pulse delay-75" />
        <div className="absolute bottom-10 right-20 w-1 h-1 bg-purple-100 rounded-full animate-pulse delay-150" />
        <div className="absolute top-1/2 right-10 w-0.5 h-0.5 bg-white rounded-full opacity-70" />
        <div className="absolute bottom-1/2 left-1/4 w-1 h-1 bg-cyan-100 rounded-full animate-pulse delay-300" />
        <div className="absolute top-20 right-1/4 w-3 h-3 bg-cyan-400/20 blur-sm rounded-full animate-pulse duration-[3s]" />
      </div>

      {/* Floating Particles (Music Notes) - Kept original logic */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <div className="absolute top-1/4 left-1/4 text-2xl text-cyan-400/60 animate-[floatUp_6s_linear_infinite]">♪</div>
        <div className="absolute top-1/3 right-1/4 text-3xl text-fuchsia-400/60 animate-[floatUp_8s_linear_infinite_1s]">♫</div>
        <div className="absolute bottom-1/3 left-1/3 text-xl text-violet-400/50 animate-[floatUp_9s_linear_infinite_0.5s]">♩</div>
      </div>

      {/* --- ZERO GRAVITY WRAPPER --- */}
      {/* Added a slow bounce (duration 10s) to simulate floating in space without gravity */}
      <div className="animate-[bounce_10s_infinite]">
        
        {/* --- ROBOT CONTAINER (UNTOUCHED) --- */}
        <div className="relative z-20 flex flex-col items-center animate-[groove_3s_ease-in-out_infinite] group-hover:[animation-duration:1.5s]">
          {/* --- HEAD --- */}
          <div className="relative z-30 animate-[headBop_3s_ease-in-out_infinite] group-hover:[animation-duration:1.5s]">
            {/* Antenna */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex flex-col items-center">
              <div className="w-3 h-3 bg-red-500 rounded-full shadow-[0_0_20px_rgba(239,68,68,1)] animate-pulse" />
              <div className="w-0.5 h-10 bg-linear-to-b from-slate-300 to-slate-700" />
              <div className="w-6 h-1 bg-slate-400 rounded-full" />
            </div>
            {/* Face */}
            <div className="w-44 h-36 bg-linear-to-br from-slate-100 via-slate-300 to-slate-400 rounded-[2.5rem] border-[3px] border-white/60 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] flex items-center justify-center relative overflow-hidden">
              <div className="w-36 h-24 bg-slate-900 rounded-[1.8rem] flex items-center justify-center gap-5 border border-slate-700 shadow-inner relative overflow-hidden group-hover:bg-slate-800 transition-colors duration-300">
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-white/10 blur-xl rounded-full" />
                {/* Eyes - Blink stays somewhat fast or it looks weird */}
                <div className="relative w-10 h-10 bg-cyan-400 rounded-full shadow-[0_0_25px_rgba(34,211,238,0.6)] animate-[blink_5s_infinite]">
                  <div className="absolute top-2 right-2 w-2.5 h-2.5 bg-white rounded-full opacity-90" />
                </div>
                <div className="relative w-10 h-10 bg-cyan-400 rounded-full shadow-[0_0_25px_rgba(34,211,238,0.6)] animate-[blink_5s_infinite_0.1s]">
                  <div className="absolute top-2 right-2 w-2.5 h-2.5 bg-white rounded-full opacity-90" />
                </div>
              </div>
              <div className="absolute bottom-6 left-6 w-4 h-2 bg-rose-500/20 blur-sm rounded-full" />
              <div className="absolute bottom-6 right-6 w-4 h-2 bg-rose-500/20 blur-sm rounded-full" />
            </div>
          </div>
          {/* --- BODY --- */}
          <div className="relative -mt-5 z-20">
            <div className="w-55 h-45 bg-linear-to-b from-slate-200 to-slate-400 rounded-[3rem] shadow-xl border-t-2 border-white/50 flex flex-col items-center justify-center relative">
              <div className="absolute top-4 w-32 h-1 bg-slate-400/30 rounded-full" />
              {/* Equalizer (Slightly slower) */}
              <div className="w-40 h-25 bg-black rounded-2xl border-2 border-slate-600 shadow-[inset_0_0_15px_rgba(0,0,0,1)] flex items-center justify-center overflow-hidden">
                <p className="text-cyan-300 font-bold text-sm tracking-wide animate-[textBounce_1.2s_ease-in-out_infinite]">
                  {message}
                </p>
              </div>
              <div className="absolute bottom-4 w-8 h-8 rounded-full bg-slate-700 border border-slate-500 flex items-center justify-center shadow-md">
                <div className="w-3 h-3 bg-cyan-300 rounded-full animate-pulse shadow-[0_0_10px_rgba(103,232,249,0.8)]" />
              </div>
            </div>
            {/* --- ARMS --- */}
            {/* Left */}
            <div className="absolute top-8 -left-12 origin-right animate-[swingLeft_3s_ease-in-out_infinite] group-hover:[animation-duration:1.5s]">
              <div className="w-14 h-14 bg-linear-to-br from-slate-200 to-slate-400 rounded-full border border-white shadow-lg absolute -right-3 -top-3 z-10" />
              <div className="w-10 h-28 bg-slate-300 rounded-full border border-slate-400/50 shadow-inner" />
              <div className="w-12 h-14 bg-linear-to-b from-slate-100 to-slate-300 rounded-2xl absolute -bottom-10 -left-1 border border-white shadow-sm" />
            </div>
            {/* Right */}
            <div className="absolute top-8 -right-12 origin-left animate-[swingRight_3s_ease-in-out_infinite] group-hover:[animation-duration:1.5s] z-40">
              <div className="w-14 h-14 bg-linear-to-br from-slate-200 to-slate-400 rounded-full border border-white shadow-lg absolute -left-3 -top-3 z-10" />
              <div className="w-10 h-28 bg-slate-300 rounded-full border border-slate-400/50 shadow-inner" />
              <div className="w-12 h-14 bg-linear-to-b from-slate-100 to-slate-300 rounded-2xl absolute -bottom-10 -left-1 border border-white shadow-sm flex justify-center" />
            </div>
          </div>
          {/* --- LEGS --- */}
          <div className="flex gap-12 -mt-6 relative z-10">
            <div className="flex flex-col items-center animate-[legMove_3s_ease-in-out_infinite] group-hover:[animation-duration:1.5s]">
              <div className="w-12 h-24 bg-linear-to-b from-slate-700 to-slate-700 rounded-b-full shadow-inner border-x border-slate-600" />
              <div className="w-20 h-10 bg-white rounded-full -mt-4 shadow-lg border-b-8 border-slate-300 relative z-10" />
            </div>
            <div className="flex flex-col items-center animate-[legMove_3s_ease-in-out_infinite_1.5s] group-hover:[animation-duration:1.5s]">
              <div className="w-12 h-24 bg-linear-to-b from-slate-700 to-slate-700 rounded-b-full shadow-inner border-x border-slate-600" />
              <div className="w-20 h-10 bg-white rounded-full -mt-4 shadow-lg border-b-8 border-slate-300 relative z-10" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}