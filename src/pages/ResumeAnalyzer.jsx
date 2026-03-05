
import { useState, useEffect, useRef } from 'react';
import { Upload, FileText, Sparkles, TrendingUp, AlertCircle, CheckCircle, Target, Zap, ChevronRight, Activity, MousePointer2 } from 'lucide-react';
import ResumeService from '../services/ResumeService';
import Navbar from '../layout/NavBar';

const ResumeAnalyzer = () => {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisData, setAnalysisData] = useState(null);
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

  const handleAnalyze = async () => {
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
      <div className="h-screen pt-29 bg-neutral-950 text-slate-200 font-sans overflow-hidden flex flex-col lg:flex-row relative selection:bg-cyan-500/30 selection:text-cyan-100">
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-cyan-900/10 bg-size[24px_24px]"></div>
          <div className="absolute top-[-10%] left-[-10%] w-125 h-125 bg-blue-600/20 blur-[100px] rounded-full mix-blend-screen"></div>
          <div className="absolute bottom-[10%] right-[-5%] w-100 h-100 bg-teal-600/10 blur-[100px] rounded-full mix-blend-screen"></div>
        </div>

        <div className="lg:w-md shrink-0 h-full bg-slate-900/20 backdrop-blur-xl border-r border-slate-800 p-6 flex flex-col z-10 shadow-2xl">
          {/* Header Logo Area */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-linear-to-br from-cyan-500 to-indigo-600 rounded-lg shadow-lg shadow-cyan-500/20">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white tracking-tight">Resume <span className="text-cyan-400">Analyzer</span></h1>
            </div>
            <p className="text-slate-500 text-sm">Optimize your profile for the perfect role.</p>
          </div>

          {/* Input Controls Container - Flex Grow to fill space */}
          <div className="flex-1 flex flex-col gap-6 overflow-y-auto custom-scrollbar pr-2">

            {/* File Upload */}
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider flex items-center">
                <Upload className="w-4 h-4 mr-2 text-cyan-500" /> Upload Resume
              </h2>
              <input type="file" ref={fileInputRef} onChange={handleFileChange} accept=".pdf,.doc,.docx" className="hidden" />
              <button
                onClick={() => fileInputRef.current?.click()}
                className={`w-full group relative border border-dashed rounded-xl p-6 transition-all duration-300 
                        ${file ? 'border-cyan-500/50 bg-cyan-900/10' : 'border-slate-700 bg-slate-900/50 hover:bg-slate-800 hover:border-slate-500'}`}
              >
                <div className="flex flex-col items-center justify-center">
                  <div className={`p-3 rounded-full mb-3 transition-colors ${file ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-800 text-slate-500 group-hover:bg-slate-700'}`}>
                    <FileText className="w-6 h-6" />
                  </div>
                  <p className={`text-sm font-medium truncate max-w-64 ${file ? 'text-cyan-100' : 'text-slate-400'}`}>
                    {file ? file.name : 'Click to browse or drop file'}
                  </p>
                  {!file && <p className="text-xs text-slate-600 mt-1">PDF, DOC, DOCX</p>}
                </div>
              </button>
            </div>

            {/* Job Description - Flex Grow to fill remaining height */}
            <div className="flex-1 flex flex-col min-h-50">
              <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider flex items-center mb-3">
                <FileText className="w-4 h-4 mr-2 text-indigo-500" /> Job Context
              </h2>
              <div className="relative flex-1 group">
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the job description here..."
                  className="w-full h-70 p-4 bg-slate-950/50 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 text-slate-300 placeholder-slate-600 resize-none transition-all outline-none text-sm leading-relaxed"
                />
                <div className="absolute bottom-4 right-4 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-[10px] text-slate-500 bg-slate-900 border border-slate-700 px-2 py-1 rounded-md">
                    Markdown Supported
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Area (Fixed at bottom) */}
          <div className="mt-6 pb-10 border-t border-slate-800">
            {error && (
              <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-xs flex items-center">
                <AlertCircle className="w-4 h-4 mr-2 shrink-0" />
                {error}
              </div>
            )}
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing || !file || !jobDescription.trim()}
              className="w-full py-4 bg-linear-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white rounded-xl font-bold shadow-lg shadow-cyan-900/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative flex items-center">
                {isAnalyzing ? (
                  <><Zap className="w-5 h-5 mr-2 animate-pulse text-yellow-300" /> Analyzing...</>
                ) : (
                  <><MousePointer2 className="w-5 h-5 mr-2" /> Start Analysis</>
                )}
              </span>
            </button>
          </div>
        </div>

        <div className="flex-1 h-full relative overflow-hidden">
          {/* Scrollable Content Container */}
          <div className="h-full overflow-y-auto custom-scrollbar p-6 lg:p-10 scroll-smooth">
            <div className="max-w-5xl mx-auto space-y-8 pb-10">

              {/* Empty State / Welcome Screen */}
              {(!isAnalyzing && !analysisData) && (
                <div className="h-full min-h-[60vh] flex flex-col items-center justify-center text-center">
                  <div className="w-24 h-24 bg-slate-900 rounded-full flex items-center justify-center mb-8 border border-slate-800 shadow-[0_0_50px_rgba(79,70,229,0.1)]">
                    <TrendingUp className="w-10 h-10 text-slate-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-4">Ready to Optimize</h2>
                  <p className="text-slate-400 max-w-md text-lg leading-relaxed">
                    Upload your resume on the left panel and provide the job details to receive a comprehensive AI gap analysis.
                  </p>
                </div>
              )}

              {/* Analysis Dashboard */}
              {(isAnalyzing || analysisData) && (
                <div className="animate-fadeIn space-y-8">

                  {/* Top Row: Scores */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Overall Score Card */}
                    <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col justify-between h-48">
                      <div className="flex justify-between items-start">
                        <div className="flex flex-col">
                          <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Match Score</span>
                          <h3 className="text-white font-medium mt-1">Relevance</h3>
                        </div>
                        <div className="p-2 bg-emerald-500/10 rounded-lg">
                          <Target className="w-5 h-5 text-emerald-400" />
                        </div>
                      </div>
                      <div>
                        <div className="flex items-baseline gap-2 mb-2">
                          <span className={`text-5xl font-black ${getScoreColor(streamedData.score)}`}>{streamedData.score}</span>
                          <span className="text-slate-600 font-medium">/ 100</span>
                        </div>
                        <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                          <div className="h-full bg-linear-to-r from-emerald-500 to-cyan-500 transition-all duration-1000" style={{ width: `${streamedData.score}%` }} />
                        </div>
                      </div>
                    </div>

                    {/* ATS Score Card */}
                    <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col justify-between h-48">
                      <div className="flex justify-between items-start">
                        <div className="flex flex-col">
                          <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">ATS Parsability</span>
                          <h3 className="text-white font-medium mt-1">System Check</h3>
                        </div>
                        <div className="p-2 bg-purple-500/10 rounded-lg">
                          <Activity className="w-5 h-5 text-purple-400" />
                        </div>
                      </div>
                      <div>
                        <div className="flex items-baseline gap-2 mb-2">
                          <span className={`text-5xl font-black ${getScoreColor(streamedData.atsCompatibility)}`}>{streamedData.atsCompatibility}</span>
                          <span className="text-slate-600 font-medium">/ 100</span>
                        </div>
                        <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                          <div className="h-full bg-linear-to-r from-purple-500 to-indigo-500 transition-all duration-1000" style={{ width: `${streamedData.atsCompatibility}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Middle Row: Strengths & Weaknesses */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Strengths */}
                    <div className="bg-slate-900/40 backdrop-blur-sm rounded-2xl border border-slate-800/60 overflow-hidden flex flex-col">
                      <div className="p-5 border-b border-slate-800/60 bg-emerald-950/10 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                        <h3 className="font-bold text-slate-200">Key Strengths</h3>
                      </div>
                      <div className="p-5 space-y-3">
                        {streamedData.strengths.length === 0 && isAnalyzing && <div className="text-slate-600 text-sm animate-pulse">Analyzing content...</div>}
                        {streamedData.strengths.map((item, i) => (
                          <div key={i} className="flex items-start gap-3 animate-slideIn" style={{ animationDelay: `${i * 0.1}s` }}>
                            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                            <p className="text-sm text-slate-300 leading-relaxed">{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Improvements */}
                    <div className="bg-slate-900/40 backdrop-blur-sm rounded-2xl border border-slate-800/60 overflow-hidden flex flex-col">
                      <div className="p-5 border-b border-slate-800/60 bg-orange-950/10 flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 text-orange-500" />
                        <h3 className="font-bold text-slate-200">Critical Improvements</h3>
                      </div>
                      <div className="p-5 space-y-3">
                        {streamedData.improvements.length === 0 && isAnalyzing && <div className="text-slate-600 text-sm animate-pulse">Identifying gaps...</div>}
                        {streamedData.improvements.map((item, i) => (
                          <div key={i} className="flex items-start gap-3 animate-slideIn" style={{ animationDelay: `${i * 0.1}s` }}>
                            <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 shrink-0 shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
                            <p className="text-sm text-slate-300 leading-relaxed">{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Keyword Cloud */}
                  {streamedData.keywords.length > 0 && (
                    <div className="bg-slate-900/40 backdrop-blur-sm rounded-2xl border border-slate-800/60 p-6">
                      <h3 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-cyan-500" /> Keyword Matching
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {streamedData.keywords.map((word, i) => (
                          <span key={i} className="px-3 py-1.5 bg-slate-800 border border-slate-700 text-indigo-300 text-sm rounded-lg animate-fadeIn hover:bg-indigo-500/20 hover:border-indigo-500/40 transition-colors cursor-default">
                            {word}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Detailed Suggestions */}
                  {streamedData.suggestions.length > 0 && (
                    <div className="space-y-4">
                      <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <Zap className="w-5 h-5 text-yellow-400" /> Actionable Recommendations
                      </h3>
                      <div className="grid gap-4">
                        {streamedData.suggestions.map((sugg, i) => (
                          <div key={i} className="group bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 p-5 rounded-xl transition-all animate-slideIn">
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">{sugg.section}</h4>
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${getPriorityColor(sugg.priority)}`}>
                                {sugg.priority}
                              </span>
                            </div>
                            <p className="text-slate-400 text-sm">{sugg.recommendation}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ResumeAnalyzer;