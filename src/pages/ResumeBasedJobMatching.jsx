import Navbar from '../layout/NavBar';

const ResumeBasedJobMatching = () => {
  return (
    <>
    <Navbar MainButtonText="Back" MainButtonRoute="/command-center" />
    <div className="min-h-screen bg-slate-950/30 flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      
      {/* --- Colorful Background Blurs --- */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-purple-600 rounded-full mix-blend-screen filter blur-[128px] opacity-40"></div>
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-cyan-600 rounded-full mix-blend-screen filter blur-[128px] opacity-40"></div>

      {/* --- Main Content --- */}
      <div className="relative z-10 text-center max-w-3xl mx-auto w-full">
        
        {/* Little Badge */}
        <div className="inline-block px-4 py-1.5 rounded-full border border-slate-800 bg-slate-900/50 text-cyan-400 text-sm font-semibold tracking-wide backdrop-blur-md mb-8">
          🚀 Launching Soon
        </div>

        {/* Gradient Heading */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-cyan-400 via-purple-500 to-pink-500 mb-6 drop-shadow-sm">
          Something Awesome Is Cooking.
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-slate-400 mb-10 leading-relaxed max-w-2xl mx-auto">
          We're building an experience that will blow your mind. 
        </p>
      </div>

      {/* --- Simple Footer/Socials Placeholder --- */}
      <div className="absolute bottom-8 z-10 flex gap-6 text-slate-500">
        <a href="#" className="hover:text-cyan-400 transition-colors">Twitter</a>
        <a href="#" className="hover:text-purple-400 transition-colors">Discord</a>
        <a href="#" className="hover:text-pink-400 transition-colors">Instagram</a>
      </div>
      
    </div>
    </>
  );
};

export default ResumeBasedJobMatching;