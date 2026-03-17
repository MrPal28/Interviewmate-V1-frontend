
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { problemList } from "../services/CodingService";
import Navbar from '../layout/NavBar';

function CodingProblemList() {
  const navigate = useNavigate();

  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({
    search: "",
    difficulty: "",
    tag: "",
    page: 0,
    size: 10
  });

  const [totalPages, setTotalPages] = useState(0);


  useEffect(() => {
    const fetchProblems = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await problemList(filters);

        setProblems(data.content || []);
        setTotalPages(data.totalPages || 0);
      } catch (err) {
        console.error("Failed to fetch problems:", err);
        setError("Failed to load problems. Please check your connection.");
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(fetchProblems, 400);
    return () => clearTimeout(timeoutId);

  }, [filters]);

  const handleSolveClick = (problemId) => {
    navigate(`/coding/${problemId}`);
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      page: 0
    }));
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 0 && newPage < totalPages) {
      setFilters(prev => ({ ...prev, page: newPage }));
    }
  };

  const getDifficultyColor = (difficulty) => {
    if (!difficulty) return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
    switch (difficulty.toUpperCase()) {
      case 'EASY': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case 'MEDIUM': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
      case 'HARD': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
      default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
    }
  };

  return (
    <>
      <Navbar MainButtonText='Back' MainButtonRoute='/command-center' />
      <div className="relative min-h-screen bg-neutral-950 text-slate-300 pt-22 font-sans selection:bg-indigo-500/30 overflow-x-hidden flex flex-col">

        <div className="absolute top-[-10%] left-[-10%] w-[125vw] md:w-125 h-[125vw] md:h-125 bg-indigo-600/20 rounded-full blur-[100px] pointer-events-none" style={{ willChange: "transform" }} />
        <div className="absolute bottom-[10%] right-[-5%] w-[150vw] md:w-150 h-[150vw] md:h-150 bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" style={{ willChange: "transform" }} />
        <div className="absolute top-1/4 right-[-12%] w-screen md:w-100 h-[175vw] md:h-175 bg-indigo-500/10 rounded-full blur-[130px] pointer-events-none" style={{ willChange: "transform" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full md:w-md h-[112vw] md:h-112 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" style={{ willChange: "transform" }} />

        <div className="relative z-10 w-full max-w-7xl mx-auto pl-4 pr-4 flex-1 flex flex-col">

          <div className="mb-6 md:mb-10 text-center md:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-white to-slate-400 mb-2 md:mb-3">
              Problem Set
            </h1>
            <p className="text-slate-400 text-base md:text-lg">
              Sharpen your skills with these challenges.
            </p>
          </div>

          <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/60 rounded-2xl p-4 flex flex-col md:flex-row gap-3 md:gap-4 mb-8 md:mb-10 shadow-lg shadow-black/20">

            {/* Search Input */}
            <div className="relative flex-1 group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-slate-500 group-focus-within:text-indigo-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search by title..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="block w-full pl-10 pr-4 py-3 md:py-2.5 bg-slate-950/50 border border-slate-700/50 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-sm md:text-base"
              />
            </div>

            {/* Dropdown & Tag - Placed side-by-side on mobile using grid */}
            <div className="grid grid-cols-2 md:flex gap-3 md:gap-4">
              <select
                value={filters.difficulty}
                onChange={(e) => handleFilterChange('difficulty', e.target.value)}
                className="w-full md:w-40 lg:w-48 px-3 py-3 md:py-2.5 bg-slate-950/50 border border-slate-700/50 rounded-xl text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 cursor-pointer text-sm md:text-base"
              >
                <option value="">All Difficulties</option>
                <option value="EASY">Easy</option>
                <option value="MEDIUM">Medium</option>
                <option value="HARD">Hard</option>
              </select>

              <input
                type="text"
                placeholder="Filter tag..."
                value={filters.tag}
                onChange={(e) => handleFilterChange('tag', e.target.value)}
                className="w-full md:w-48 lg:w-56 px-4 py-3 md:py-2.5 bg-slate-950/50 border border-slate-700/50 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 text-sm md:text-base"
              />
            </div>
            <button onClick={()=>(navigate('/past-submissions'))}
            className="w-full md:w-auto px-6 py-2.5 bg-white/3 hover:bg-white/8 border border-white/10 backdrop-blur-md rounded-xl text-slate-200 text-sm font-medium transition-all duration-300 hover:border-indigo-500/50 hover:shadow-[0_0_20px_rgba(99,102,241,0.15)] active:scale-95">
              Submissions
            </button>
          </div>

          {/* Content Area */}
          <div className="flex-1">
            {error ? (
              <div className="p-6 bg-red-900/20 border border-red-900/50 text-red-200 rounded-2xl text-center shadow-lg">
                {error}
              </div>
            ) : loading ? (
              /* Skeleton Loading State */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-slate-900/40 h-56 rounded-2xl animate-pulse border border-slate-800/60"></div>
                ))}
              </div>
            ) : problems.length === 0 ? (
              /* Empty State */
              <div className="text-center py-24 px-4 bg-slate-900/30 rounded-3xl border border-dashed border-slate-700/50">
                <p className="text-slate-400 text-lg mb-2">No problems match your filters.</p>
                <button
                  onClick={() => setFilters({ ...filters, search: '', difficulty: '', tag: '' })}
                  className="mt-2 text-indigo-400 hover:text-indigo-300 font-medium hover:underline transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              /* Problems Grid */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {problems.map((problem) => (
                  <div
                    key={problem.id}
                    className="group relative bg-slate-900/80 backdrop-blur-sm rounded-2xl border border-slate-800/80 hover:border-indigo-500/50 transition-all duration-300 flex flex-col hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/10 overflow-hidden"
                  >
                    <div className="p-5 sm:p-6 grow z-10 flex flex-col">
                      <div className="flex justify-between items-start mb-4">
                        <span className={`text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full border uppercase tracking-wider ${getDifficultyColor(problem.difficulty)}`}>
                          {problem.difficulty}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-slate-100 mb-4 line-clamp-2 group-hover:text-indigo-300 transition-colors">
                        {problem.title}
                      </h3>

                      <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-800/50 text-sm text-slate-400">
                        <div className="flex items-center gap-1.5 max-w-[50%]">
                          <svg className="w-4 h-4 shrink-0 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path></svg>
                          <span className="truncate">{problem.tags ? problem.tags[0] : (problem.topic || 'N/A')}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <svg className="w-4 h-4 shrink-0 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                          <span>{problem.acceptance || 'N/A'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-950/50 p-4 sm:p-5 border-t border-slate-800/50 z-10">
                      <button
                        onClick={() => handleSolveClick(problem.id)}
                        className="w-full bg-linear-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold py-3 sm:py-2.5 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 active:scale-[0.98]"
                      >
                        Solve Challenge
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Pagination */}
          {!loading && !error && problems.length > 0 && (
            <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 mt-10 md:mt-12 mb-8">
              <button
                disabled={filters.page === 0}
                onClick={() => handlePageChange(filters.page - 1)}
                className="px-4 sm:px-5 py-2.5 sm:py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all text-sm font-medium backdrop-blur-sm"
              >
                Previous
              </button>
              <span className="text-slate-500 text-sm sm:text-base bg-slate-900/40 px-4 py-2 rounded-xl border border-slate-800/50 backdrop-blur-sm">
                Page <span className="text-slate-200 font-bold mx-0.5">{filters.page + 1}</span> of {totalPages}
              </span>
              <button
                disabled={filters.page >= totalPages - 1}
                onClick={() => handlePageChange(filters.page + 1)}
                className="px-4 sm:px-5 py-2.5 sm:py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all text-sm font-medium backdrop-blur-sm"
              >
                Next
              </button>
            </div>
          )}

        </div>
      </div>
    </>
  );
}

export default CodingProblemList;