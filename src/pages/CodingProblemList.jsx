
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
      <div className="min-h-screen bg-neutral-950 text-slate-300 pt-18 font-sans selection:bg-indigo-500/30">
        <div className="absolute top-[-10%] left-[-10%] w-125 h-125 bg-indigo-600/20 rounded-full blur-[100px]" style={{ willChange: "transform" }} />
        <div className="absolute bottom-[10%] right-[-5%] w-150 h-150 bg-cyan-600/10 rounded-full blur-[100px]" style={{ willChange: "transform" }} />
        <div className="absolute top-1/4 right-[-12%] w-100 h-175 bg-indigo-500/10 rounded-full blur-[130px]" style={{ willChange: "transform" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-md h-112 bg-purple-600/10 rounded-full blur-[140px]" style={{ willChange: "transform" }} />

        <div className="relative max-w-7xl mx-auto p-6 md:p-12">

          <div className="mb-10">
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-white to-slate-400 mb-2">
              Problem Set
            </h1>
            <p className="text-slate-400 text-lg">
              Sharpen your skills with these challenges.
            </p>
          </div>

          {/* Filters Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">

            {/* Search Input */}
            <div className="relative grow group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-slate-500 group-focus-within:text-indigo-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search by title..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="block w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all shadow-lg"
              />
            </div>

            {/* Difficulty Dropdown */}
            <select
              value={filters.difficulty}
              onChange={(e) => handleFilterChange('difficulty', e.target.value)}
              className="w-full md:w-48 px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 cursor-pointer"
            >
              <option value="">All Difficulties</option>
              <option value="EASY">Easy</option>
              <option value="MEDIUM">Medium</option>
              <option value="HARD">Hard</option>
            </select>

            {/* Tag Input */}
            <input
              type="text"
              placeholder="Filter by tag (e.g. array)..."
              value={filters.tag}
              onChange={(e) => handleFilterChange('tag', e.target.value)}
              className="w-full md:w-64 px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500"
            />
          </div>

          {/* Content Area */}
          {error ? (
            <div className="p-6 bg-red-900/20 border border-red-900/50 text-red-200 rounded-xl text-center">
              {error}
            </div>
          ) : loading ? (
            /* Skeleton Loading State */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-slate-900/50 h-64 rounded-2xl animate-pulse border border-slate-800"></div>
              ))}
            </div>
          ) : problems.length === 0 ? (
            /* Empty State */
            <div className="text-center py-20 bg-slate-900/50 rounded-3xl border border-dashed border-slate-800">
              <p className="text-slate-400 text-lg">No problems found.</p>
              <button onClick={() => setFilters({ ...filters, search: '', difficulty: '', tag: '' })} className="mt-4 text-indigo-400 hover:underline">
                Clear Filters
              </button>
            </div>
          ) : (
            /* Problems Grid */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {problems.map((problem) => (
                <div
                  key={problem.id}
                  className="group relative bg-slate-900 rounded-2xl border border-slate-800 hover:border-indigo-500/50 transition-all duration-300 flex flex-col hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/10 overflow-hidden"
                >
                  <div className="p-6 grow z-10">
                    <div className="flex justify-between items-start mb-4">
                      <span className={`text-xs font-bold px-3 py-1 rounded-full border ${getDifficultyColor(problem.difficulty)}`}>
                        {problem.difficulty}
                      </span>
                      <span className="text-xs font-mono text-slate-600 group-hover:text-indigo-400 transition-colors">
                        #{problem.id}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-100 mb-3 truncate group-hover:text-indigo-300 transition-colors">
                      {problem.title}
                    </h3>

                    <div className="flex items-center space-x-4 text-sm text-slate-400 mt-2">
                      <div className="flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path></svg>
                        {/* Assuming backend returns 'topic' or 'tags' array */}
                        <span className="truncate max-w-25">{problem.tags ? problem.tags[0] : (problem.topic || 'N/A')}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                        <span>{problem.acceptance || 'N/A'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-900/50 p-6 pt-0 z-10">
                    <button
                      onClick={() => handleSolveClick(problem.id)}
                      className="w-full bg-linear-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20"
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


          {!loading && !error && problems.length > 0 && (
            <div className="flex justify-center items-center gap-4 mt-12">
              <button
                disabled={filters.page === 0}
                onClick={() => handlePageChange(filters.page - 1)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>
              <span className="text-slate-500">
                Page <span className="text-slate-200 font-bold">{filters.page + 1}</span> of {totalPages}
              </span>
              <button
                disabled={filters.page >= totalPages - 1}
                onClick={() => handlePageChange(filters.page + 1)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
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