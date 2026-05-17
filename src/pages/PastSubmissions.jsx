import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllSubmissions } from '../services/CodingService';
import { Code2, Terminal, ChevronDown, CheckCircle2, XCircle, Clock, AlertCircle } from 'lucide-react';
import Navbar from '../layout/NavBar';

const PastSubmissions = () => {
  const navigate = useNavigate();
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        setLoading(true);
        const data = await getAllSubmissions();
        setSubmissions(data);
      } catch (err) {
        console.error("Failed to fetch submissions:", err);
        setError("Failed to load submissions.");
      } finally {
        setLoading(false);
      }
    };
    fetchSubmissions();
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'SUCCESS': return <CheckCircle2 size={16} className="text-emerald-400" />;
      case 'QUEUED': return <Clock size={16} className="text-amber-400" />;
      default: return <XCircle size={16} className="text-rose-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'SUCCESS': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case 'QUEUED': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
      default: return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
    }
  };

  return (
    <div className="min-h-screen text-slate-300 font-sans selection:bg-indigo-500/30 overflow-x-hidden">
      <Navbar MainButtonText={'Back'} MainButtonRoute={'/coding-problem-list'} />

      {/* --- Enhanced Animated Background --- */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[70%] h-[70%] bg-indigo-600/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[10%] right-[-5%] w-[60%] h-[60%] bg-cyan-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-50" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-24 md:px-8 lg:px-12">
        {/* Header Section */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white">
              Past <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-cyan-400">Submissions</span>
            </h1>
            <p className="text-slate-400 text-sm md:text-lg font-medium">
              A chronological history of your technical solutions.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-white/3 border border-white/10 rounded-2xl backdrop-blur-md">
            <Terminal size={16} className="text-indigo-400" />
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Total: {submissions.length}
            </span>
          </div>
        </div>

        {/* Status/Error/Content Logic */}
        {error ? (
          <div className="p-8 bg-red-500/5 border border-red-500/20 text-red-400 rounded-3xl backdrop-blur-xl flex items-center gap-4">
            <AlertCircle />
            <p className="font-semibold">{error}</p>
          </div>
        ) : loading ? (
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 bg-white/2 rounded-3xl animate-pulse border border-white/5" />
            ))}
          </div>
        ) : submissions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 bg-white/2 rounded-[40px] border border-dashed border-white/10 backdrop-blur-md">
            <div className="p-4 bg-indigo-500/10 rounded-full mb-4">
              <Code2 className="text-indigo-400 w-8 h-8" />
            </div>
            <p className="text-slate-400 text-xl font-medium">No code submissions found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {submissions.map((sub) => {
              const isExpanded = expandedId === sub.id;
              return (
                <div 
                  key={sub.id} 
                  className={`group transition-all duration-500 rounded-[28px] border overflow-hidden
                    ${isExpanded 
                      ? 'bg-white/4 border-white/20 shadow-2xl ring-1 ring-white/10' 
                      : 'bg-white/2 border-white/5 hover:border-white/10 hover:bg-white/3'
                    }`}
                >
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : sub.id)}
                    className="w-full flex items-center justify-between p-5 md:p-6 text-left"
                  >
                    <div className="flex items-center gap-4 md:gap-6">
                      {/* Status Icon Wrapper */}
                      <div className={`p-3 rounded-2xl bg-slate-950/50 border border-white/5 shadow-inner transition-transform duration-300 ${isExpanded ? 'scale-110' : ''}`}>
                        {getStatusIcon(sub.status)}
                      </div>

                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 md:gap-3">
                          <span className="text-sm md:text-base font-bold text-white tracking-tight">
                            Problem #{sub.problemId.slice(-6)}
                          </span>
                          <span className={`text-[10px] md:text-xs font-black px-2.5 py-1 rounded-lg border uppercase tracking-wider
                            ${getStatusColor(sub.status)}`}
                          >
                            {sub.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-[11px] md:text-xs text-slate-500 font-semibold uppercase tracking-widest">
                          <span className="flex items-center gap-1.5"><Code2 size={12} className="text-indigo-500" /> {sub.language}</span>
                          <span className="flex items-center gap-1.5"><Clock size={12} /> {new Date(sub.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>

                    <div className={`p-2 rounded-full bg-white/5 text-slate-500 transition-all duration-300 ${isExpanded ? 'rotate-180 bg-indigo-500/20 text-indigo-400' : ''}`}>
                      <ChevronDown size={20} />
                    </div>
                  </button>

                  {/* Expandable Code Section */}
                  <div className={`transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-150 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                    <div className="px-5 pb-6 md:px-6 md:pb-8">
                      <div className="relative group/code">
                        <div className="absolute top-4 right-4 z-20 flex gap-2">
                            <span className="px-2 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-slate-500">ReadOnly</span>
                        </div>
                        <pre className="relative z-10 bg-slate-950/80 rounded-2xl p-5 md:p-6 text-[12px] md:text-sm font-mono text-indigo-100/80 overflow-x-auto border border-white/5 shadow-2xl leading-relaxed custom-scrollbar">
                          {sub.sourceCode}
                        </pre>
                        {/* Decorative background glow for code */}
                        <div className="absolute inset-0 bg-indigo-500/5 blur-2xl rounded-full scale-75 opacity-0 group-hover/code:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      
      {/* Footer Mobile Padding */}
      <div className="h-20 lg:hidden" />
    </div>
  );
};

export default PastSubmissions;
