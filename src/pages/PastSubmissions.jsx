import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllSubmissions } from '../services/CodingService';
import { ArrowLeft, CheckCircle2, XCircle, Clock, Code2 } from 'lucide-react';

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
    <div className="min-h-screen bg-neutral-950 text-slate-300 font-sans selection:bg-indigo-500/30">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[100px]" style={{ willChange: "transform" }} />
      <div className="absolute bottom-[10%] right-[-5%] w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[100px]" style={{ willChange: "transform" }} />

      <div className="relative max-w-5xl mx-auto p-6 md:p-12">
        <div className="mb-10">
          <button
            onClick={() => navigate('/coding-problem-list')}
            className="flex items-center gap-2 text-slate-400 hover:text-indigo-400 transition-colors mb-6 text-sm"
          >
            <ArrowLeft size={16} />
            Back to Problems
          </button>
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 mb-2">
            Past Submissions
          </h1>
          <p className="text-slate-400 text-lg">
            Review your previous code submissions.
          </p>
        </div>

        {error ? (
          <div className="p-6 bg-red-900/20 border border-red-900/50 text-red-200 rounded-xl text-center">{error}</div>
        ) : loading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="bg-slate-900/50 h-20 rounded-xl animate-pulse border border-slate-800"></div>
            ))}
          </div>
        ) : submissions.length === 0 ? (
          <div className="text-center py-20 bg-slate-900/50 rounded-3xl border border-dashed border-slate-800">
            <p className="text-slate-400 text-lg">No submissions yet.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {submissions.map((sub) => (
              <div key={sub.id} className="bg-slate-900 rounded-xl border border-slate-800 hover:border-slate-700 transition-all overflow-hidden">
                <button
                  onClick={() => setExpandedId(expandedId === sub.id ? null : sub.id)}
                  className="w-full flex items-center justify-between p-4 text-left"
                >
                  <div className="flex items-center gap-4">
                    {getStatusIcon(sub.status)}
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-slate-200">Problem: {sub.problemId.slice(-6)}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusColor(sub.status)}`}>
                          {sub.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                        <span className="flex items-center gap-1"><Code2 size={12} /> {sub.language}</span>
                        <span>{new Date(sub.createdAt).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  <svg className={`w-4 h-4 text-slate-500 transition-transform ${expandedId === sub.id ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {expandedId === sub.id && (
                  <div className="border-t border-slate-800 p-4">
                    <pre className="bg-zinc-950 rounded-lg p-4 text-xs font-mono text-zinc-300 overflow-x-auto max-h-80 overflow-y-auto border border-zinc-800">
                      {sub.sourceCode}
                    </pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PastSubmissions;
