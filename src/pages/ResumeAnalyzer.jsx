
import { useState, useEffect, useRef } from 'react';
import { Upload, FileText, Sparkles, TrendingUp, AlertCircle, CheckCircle, Target, Zap, Activity, MousePointer2, Check } from 'lucide-react';
import ResumeService from '../services/ResumeService';
import Navbar from '../layout/NavBar';

const ResumeAnalyzer = () => {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisData, setAnalysisData] = useState(null);
  const [isFromUs, setIsFromUs] = useState(null); // null, true, or false
  const [resumeFound, setResumeFound] = useState(true);
  const [checkingResume, setCheckingResume] = useState(false);
  const [streamedData, setStreamedData] = useState({
    score: 0,
    atsCompatibility: 0,
    strengths: [],
    improvements: [],
    keywords: [],
    suggestions: []
  });
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  // --- LOGIC: Streaming Animation (Unchanged) ---
  useEffect(() => {
    if (analysisData && isAnalyzing) {
      let currentProgress = 0;
      const targetScore = analysisData.score;
      const targetAts = analysisData.atsCompatibility;

      const scoreInterval = setInterval(() => {
        currentProgress += 1;
        if (currentProgress <= targetScore) {
          setStreamedData(prev => ({ ...prev, score: currentProgress }));
        }
      }, 20);

      setTimeout(() => {
        let atsProgress = 0;
        const atsInterval = setInterval(() => {
          atsProgress += 1;
          if (atsProgress <= targetAts) {
            setStreamedData(prev => ({ ...prev, atsCompatibility: atsProgress }));
          } else {
            clearInterval(atsInterval);
          }
        }, 20);
      }, 300);

      // Cascading animations for lists
      const animateList = (listName, data, delayStart, delayPerItem) => {
        setTimeout(() => {
          data.forEach((item, index) => {
            setTimeout(() => {
              setStreamedData(prev => ({
                ...prev,
                [listName]: [...prev[listName], item]
              }));
            }, index * delayPerItem);
          });
        }, delayStart);
      };

      animateList('strengths', analysisData.strengths, 1000, 200);
      animateList('improvements', analysisData.improvements, 1500, 200);
      animateList('keywords', analysisData.keywords, 2000, 100);

      setTimeout(() => {
        analysisData.suggestions.forEach((suggestion, index) => {
          setTimeout(() => {
            setStreamedData(prev => ({
              ...prev,
              suggestions: [...prev.suggestions, suggestion]
            }));
          }, index * 250);
        });
        setTimeout(() => setIsAnalyzing(false), analysisData.suggestions.length * 250 + 2500);
      }, 2500);

      return () => clearInterval(scoreInterval);
    }
  }, [analysisData]);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0] ?? null;
    const { valid, error: validationError } = ResumeService.validateFile(selectedFile);

    if (!valid) {
      setError(validationError);
      setFile(null);
      return;
    }

    setFile(selectedFile);
    setError('');
  };

  const handleAnalyzeWithFile = async () => {
    if (!file || !jobDescription.trim()) {
      setError('Please upload a resume and enter a job description');
      return;
    }

    setIsAnalyzing(true);
    setError('');
    setAnalysisData(null);
    setStreamedData({ score: 0, atsCompatibility: 0, strengths: [], improvements: [], keywords: [], suggestions: [] });

    try {
      const data = await ResumeService.analyzeFile(file, jobDescription);
      setAnalysisData(data);
    } catch (err) {
      console.error('Resume analysis error:', err);
      setError(typeof err === 'string' ? err : err.message || 'Failed to analyze resume. Please try again.');
      setIsAnalyzing(false);
    }
  };

  const handleAnalyzeWithResumeId = async () => {
    if (!jobDescription.trim()) {
      setError('Please upload a resume and enter a job description');
      return;
    }

    setIsAnalyzing(true);
    setError('');
    setAnalysisData(null);
    setStreamedData({ score: 0, atsCompatibility: 0, strengths: [], improvements: [], keywords: [], suggestions: [] });

    try {
      const resumeId = localStorage.getItem('resumeid');
      const data = await ResumeService.analyzeById(resumeId, jobDescription);
      setAnalysisData(data);
    } catch (err) {
      console.error('Resume analysis error:', err);
      setError(typeof err === 'string' ? err : err.message || 'Failed to analyze resume. Please try again.');
      setIsAnalyzing(false);
    }
  };


  // --- HELPERS ---
  const getScoreColor = (score) => {
    if (score >= 70) return 'text-emerald-400';
    if (score >= 40) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-500/10 text-red-400 border-red-500/30';
      case 'medium': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30';
      case 'low': return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
      default: return 'bg-slate-800 text-slate-400 border-slate-700';
    }
  };

  return (
    <>
      <Navbar MainButtonRoute='/command-center' MainButtonText='Back' />
      <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans flex flex-col lg:flex-row relative">

        {/* ── Background atmosphere ── */}
        <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgb(63 63 70 / 0.6) 1px, transparent 0)',
              backgroundSize: '28px 28px',
            }}
          />
          <div className="absolute top-[5%] left-[-5%] w-125 h-125 bg-indigo-900/20 rounded-full blur-[100px] pointer-events-none" style={{ willChange: "transform" }} />
          <div className="absolute bottom-[1%] right-[15%] w-150 h-150 bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" style={{ willChange: "transform" }} />
          <div className="absolute top-[3%] right-[5%] w-100 h-175 bg-indigo-500/10 rounded-full blur-[130px] pointer-events-none" style={{ willChange: "transform" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-md h-112 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" style={{ willChange: "transform" }} />

        </div>

        <aside className="w-full pt-20 lg:w-80 xl:w-96 shrink-0 lg:h-screen lg:sticky lg:top-0 bg-blue-900/15 backdrop-blur-xl border-b lg:border-b-0 lg:border-r border-zinc-800/80 flex flex-col z-10">

          {/* Header */}
          <div className="px-6 py-5 border-b border-zinc-800/80">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-indigo-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20 shrink-0">
                <Sparkles className="w-5 h-5 text-zinc-950" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-zinc-100 leading-tight tracking-tight">
                  Resume <span className="text-indigo-400">Analyzer</span>
                </h1>
                <p className="text-xs text-zinc-500">AI-powered gap analysis</p>
              </div>
            </div>
          </div>

          {/* Scrollable Controls */}
          <div className="flex-1 flex flex-col gap-5 p-6 overflow-y-auto">

            {/* ── Source Selection Question ── */}
            <div className="flex flex-col gap-3">
              <p className="text-xl font-semibold text-zinc-300">
                Did you build your resume from us?
              </p>
              <div className="flex gap-3">
                <button
                  // onClick={() => {
                  //   setIsFromUs(true);
                  //   const id = localStorage.getItem('resumeid');
                  //   setResumeFound(!!id); // Set to true if exists, false if null
                  // }}
                  onClick={async () => {
                    setIsFromUs(true);
                    setCheckingResume(true);
                    setError('');

                    try {
                      // First check local cache
                      let resumeId = localStorage.getItem('resumeid');

                      if (!resumeId) {
                        // fallback → call API only if needed
                        const data = await ResumeService.getResume();
                        resumeId = data?.id;

                        if (resumeId) {
                          localStorage.setItem('resumeid', resumeId);
                          console.log("Resume ID:", localStorage.getItem('resumeid'));
                        }
                      }

                      setResumeFound(!!resumeId);

                    } catch (err) {
                      console.error("Resume check failed:", err);
                      setResumeFound(false);
                    } finally {
                      setCheckingResume(false);
                    }
                  }}
                  className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-medium transition-all duration-200 border ${isFromUs === true
                    ? 'bg-indigo-500/20 border-indigo-500/50 text-indigo-400'
                    : 'bg-zinc-800/30 border-zinc-700/80 text-zinc-400 hover:bg-zinc-800/60'
                    }`}
                >
                  Yes
                </button>
                <button
                  onClick={() => {
                    setIsFromUs(false);
                    setResumeFound(true); // Reset to hide any previous errors
                  }}
                  className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-medium transition-all duration-200 border ${isFromUs === false
                    ? 'bg-indigo-500/20 border-indigo-500/50 text-indigo-400'
                    : 'bg-zinc-800/30 border-zinc-700/80 text-zinc-400 hover:bg-zinc-800/60'
                    }`}
                >
                  No
                </button>
              </div>
            </div>

            {/* ── Success State: Resume Found ── */}
            {isFromUs === true && resumeFound && (
              <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-emerald-400">Resume Found!</p>
                  <p className="text-xs text-emerald-500/80">We'll use your saved profile for this.</p>
                </div>
              </div>
            )}

            {/* ── Conditional File Upload (Shows if "No" OR if "Yes" but no ID found) ── */}
            {((isFromUs === false) || (isFromUs === true && !resumeFound)) && (
              <div className="animate-in fade-in slide-in-from-top-2 duration-300 space-y-3">

                {/* Error Message for Missing Resume */}
                {isFromUs === true && !resumeFound && (
                  <div className="p-3 rounded-xl border border-red-500/30 bg-red-500/10 text-xs text-red-400 font-medium text-center">
                    Sorry, we couldn't find your saved resume. Please upload it below.
                  </div>
                )}

                <div>
                  <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest mb-2.5 flex items-center gap-1.5">
                    <Upload className="w-3 h-3" /> Resume File
                  </p>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className={`w-full text-left border-2 border-dashed rounded-xl p-4 transition-all duration-200
                ${file
                        ? 'border-amber-500/40 bg-amber-500/5 hover:bg-amber-500/8'
                        : 'border-zinc-700/80 bg-zinc-800/30 hover:bg-zinc-800/60 hover:border-zinc-600'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors
                  ${file ? 'bg-amber-500/15' : 'bg-zinc-800'}`}
                      >
                        <FileText className={`w-5 h-5 ${file ? 'text-amber-400' : 'text-zinc-500'}`} />
                      </div>
                      <div className="min-w-0">
                        <p className={`text-sm font-medium truncate ${file ? 'text-zinc-100' : 'text-zinc-400'}`}>
                          {file ? file.name : 'Click to browse'}
                        </p>
                        <p className="text-xs text-zinc-600 mt-0.5">PDF · DOC · DOCX</p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* ── Job Description (Always visible) ── */}
            <div className="flex-1 flex flex-col">
              <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest mb-2.5 flex items-center gap-1.5">
                <FileText className="w-3 h-3" /> Job Description
              </p>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the full job description here…"
                className="flex-1 min-h-50 lg:min-h-0 w-full p-4 bg-zinc-800/50 border border-zinc-700/80 rounded-xl
            focus:ring-1 focus:ring-amber-500/40 focus:border-amber-500/40
            text-zinc-300 placeholder-zinc-600 resize-none
            transition-all outline-none text-sm leading-relaxed custom-scrollbar"
              />
            </div>
          </div>

          {/* CTA — Pinned to bottom */}
          <div className="p-6 border-t border-zinc-800/80 space-y-3">
            {error && (
              <div className="p-3 bg-red-500/8 border border-red-500/20 rounded-lg text-red-400 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              onClick={(isFromUs && resumeFound) ? handleAnalyzeWithResumeId : handleAnalyzeWithFile}
              disabled={
                isAnalyzing ||
                !jobDescription.trim() ||
                isFromUs === null ||
                ((isFromUs && resumeFound) ? false : !file)
              }
              className="w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200
                      bg-green-500 hover:bg-green-400 text-zinc-950 disabled:bg-zinc-800 disabled:text-zinc-600 disabled:cursor-not-allowed">
              {isAnalyzing ? (
                <>
                  <Zap className="w-4 h-4 animate-pulse" />
                  Analyzing...
                </>
              ) : (
                <>
                  <MousePointer2 className="w-4 h-4" />
                  Start Analysis
                </>
              )}
            </button>
          </div>
        </aside>

        <main className="flex-1 pt-16 relative z-0 overflow-y-auto">
          <div className="p-5 sm:p-8 lg:p-10 max-w-8xl mx-auto pb-16">

            {/* ── Empty / Welcome State ── */}
            {!isAnalyzing && !analysisData && (
              <div className="min-h-[65vh] flex flex-col items-center justify-center text-center py-16">
                <div className="w-20 h-20 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center mb-6">
                  <TrendingUp className="w-9 h-9 text-zinc-700" />
                </div>
                <h2 className="text-2xl font-bold text-zinc-100 mb-3">Ready to Optimize</h2>
                <p className="text-zinc-500 max-w-sm leading-relaxed text-sm sm:text-base">
                  Upload your resume and paste a job description on the left to receive a comprehensive AI gap analysis.
                </p>
              </div>
            )}

            {/* ── Analysis Dashboard ── */}
            {(isAnalyzing || analysisData) && (
              <div className="space-y-5 animate-fadeIn">

                {/* Row 1: Score Cards */}
                <div className="grid grid-cols-2 gap-4">

                  {/* Match Score */}
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest">Match Score</p>
                        <p className="text-sm text-zinc-300 mt-0.5">Relevance</p>
                      </div>
                      <div className="w-8 h-8 bg-emerald-500/10 rounded-lg flex items-center justify-center shrink-0">
                        <Target className="w-4 h-4 text-emerald-400" />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-baseline gap-1 mb-2.5">
                        <span className={`text-4xl sm:text-5xl font-black tabular-nums ${getScoreColor(streamedData.score)}`}>
                          {streamedData.score}
                        </span>
                        <span className="text-zinc-600 text-sm font-medium">/100</span>
                      </div>
                      <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full transition-all duration-1000"
                          style={{ width: `${streamedData.score}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* ATS Score */}
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest">ATS Score</p>
                        <p className="text-sm text-zinc-300 mt-0.5">System Check</p>
                      </div>
                      <div className="w-8 h-8 bg-violet-500/10 rounded-lg flex items-center justify-center shrink-0">
                        <Activity className="w-4 h-4 text-violet-400" />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-baseline gap-1 mb-2.5">
                        <span className={`text-4xl sm:text-5xl font-black tabular-nums ${getScoreColor(streamedData.atsCompatibility)}`}>
                          {streamedData.atsCompatibility}
                        </span>
                        <span className="text-zinc-600 text-sm font-medium">/100</span>
                      </div>
                      <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-violet-500 rounded-full transition-all duration-1000"
                          style={{ width: `${streamedData.atsCompatibility}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Row 2: Strengths & Improvements */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  {/* Strengths */}
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
                    <div className="px-5 py-4 border-b border-zinc-800 flex items-center gap-2.5">
                      <div className="w-7 h-7 bg-emerald-500/10 rounded-lg flex items-center justify-center shrink-0">
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                      </div>
                      <h3 className="font-semibold text-zinc-200 text-sm">Key Strengths</h3>
                    </div>
                    <div className="p-5 space-y-3">
                      {streamedData.strengths.length === 0 && isAnalyzing && (
                        <p className="text-zinc-600 text-sm animate-pulse">Analyzing content…</p>
                      )}
                      {streamedData.strengths.map((item, i) => (
                        <div key={i} className="flex items-start gap-3 animate-slideIn" style={{ animationDelay: `${i * 0.08}s` }}>
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1 shrink-0" />
                          <p className="text-sm text-zinc-300 leading-relaxed">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Improvements */}
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
                    <div className="px-5 py-4 border-b border-zinc-800 flex items-center gap-2.5">
                      <div className="w-7 h-7 bg-amber-500/10 rounded-lg flex items-center justify-center shrink-0">
                        <AlertCircle className="w-4 h-4 text-amber-400" />
                      </div>
                      <h3 className="font-semibold text-zinc-200 text-sm">Critical Improvements</h3>
                    </div>
                    <div className="p-5 space-y-3">
                      {streamedData.improvements.length === 0 && isAnalyzing && (
                        <p className="text-zinc-600 text-sm animate-pulse">Identifying gaps…</p>
                      )}
                      {streamedData.improvements.map((item, i) => (
                        <div key={i} className="flex items-start gap-3 animate-slideIn" style={{ animationDelay: `${i * 0.08}s` }}>
                          <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1 shrink-0" />
                          <p className="text-sm text-zinc-300 leading-relaxed">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Row 3: Keyword Cloud */}
                {streamedData.keywords.length > 0 && (
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                      <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest">Keyword Matching</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {streamedData.keywords.map((word, i) => (
                        <span
                          key={i}
                          className="px-3 py-1.5 bg-zinc-800 border border-zinc-700
                      hover:border-amber-500/40 hover:bg-amber-500/8 hover:text-amber-300
                      text-zinc-300 text-xs font-medium rounded-lg
                      transition-all duration-200 cursor-default animate-fadeIn"
                        >
                          {word}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Row 4: Actionable Recommendations */}
                {streamedData.suggestions.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                      <h3 className="text-base font-bold text-zinc-100">Actionable Recommendations</h3>
                    </div>
                    <div className="space-y-3">
                      {streamedData.suggestions.map((sugg, i) => (
                        <div
                          key={i}
                          className="group bg-zinc-900 border border-zinc-800 hover:border-zinc-700
                      rounded-xl p-5 transition-all duration-200 animate-slideIn"
                          style={{ animationDelay: `${i * 0.06}s` }}
                        >
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <h4 className="font-semibold text-zinc-200 group-hover:text-amber-300 transition-colors text-sm leading-snug">
                              {sugg.section}
                            </h4>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border shrink-0 ${getPriorityColor(sugg.priority)}`}>
                              {sugg.priority}
                            </span>
                          </div>
                          <p className="text-zinc-400 text-sm leading-relaxed">{sugg.recommendation}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            )}
          </div>
        </main>

      </div>
    </>
  );
};

export default ResumeAnalyzer;