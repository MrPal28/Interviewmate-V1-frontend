import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  Play, FileCode, ChevronDown, CheckCircle2,
  Terminal, Cpu, Layout, Bug,
  Code2, Check, XCircle, Send
} from 'lucide-react';
import { getProblem, runCodeService, submitCode } from '../services/CodingService';

const extFor = (langId) => {
  switch (langId) {
    case 'JAVASCRIPT': return 'js';
    case 'PYTHON': return 'py';
    case 'JAVA': return 'java';
    case 'CPP': case 'C++': return 'cpp';
    default: return 'txt';
  }
};

const prettyLabel = (langId) => {
  switch (langId) {
    case 'JAVASCRIPT': return 'JavaScript';
    case 'PYTHON': return 'Python';
    case 'JAVA': return 'Java';
    case 'CPP': case 'C++': return 'C++';
    default: return langId || 'Unknown';
  }
};

const CodeEditor = () => {
  const { id: problemId } = useParams();
  const [consoleTab, setConsoleTab] = useState('results');
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [problem, setProblem] = useState(null);
  const [templates, setTemplates] = useState({});
  const [selectedLang, setSelectedLang] = useState(null);
  const [code, setCode] = useState('// Loading environment...');
  const [output, setOutput] = useState(null);
  const [consoleLogs, setConsoleLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProblem = async () => {
      try {
        setLoading(true);
        const data = await getProblem(problemId);
        setProblem(data);
        const map = {};
        (data.codeTemplates || []).forEach((t) => { map[t.languageId] = t.template; });
        setTemplates(map);
        const defaultLang = map['JAVASCRIPT'] ? 'JAVASCRIPT' : Object.keys(map)[0] || null;
        setSelectedLang(defaultLang);
        setCode(defaultLang ? map[defaultLang] : '// No template available');
      } catch (error) {
        console.error("Error fetching problem:", error);
        setCode('// Error loading problem data');
      } finally {
        setLoading(false);
      }
    };
    fetchProblem();
  }, [problemId]);

  const handleSSE = (serviceFn, setRunningState) => {
    setRunningState(true);
    setConsoleTab('logs');
    setConsoleLogs([]);
    setOutput(null);

    serviceFn(
      { problemId, languageId: selectedLang || 'JAVASCRIPT', sourceCode: code },
      (type, data) => {
        if (type === "log" || type === "stdout") {
          setConsoleLogs(prev => [...prev, data.message || JSON.stringify(data)]);
        }
        if (type === "result" || type === "submission_result") {
          setOutput({
            status: data.status || 'Accepted',
            runtime: data.runtime || '0ms',
            memory: data.memory || '0KB',
            cases: data.testCases || []
          });
          setConsoleTab('results');
        }
      },
      (err) => {
        setConsoleLogs(prev => [...prev, `Error: ${err.message}`]);
        setRunningState(false);
      },
      () => setRunningState(false)
    );
  };

  const handleRunCode = () => handleSSE(runCodeService, setIsRunning);
  const handleSubmitCode = () => handleSSE(submitCode, setIsSubmitting);

  const handleLanguageSwitch = (newLang) => {
    if (!templates[newLang]) return;
    const currentTemplate = selectedLang ? templates[selectedLang] : null;
    if (currentTemplate && code === currentTemplate) {
      setCode(templates[newLang]);
    } else {
      if (window.confirm('Reset code to switch language? Unsaved changes will be lost.')) {
        setCode(templates[newLang]);
      } else {
        return;
      }
    }
    setSelectedLang(newLang);
  };

  const isBusy = isRunning || isSubmitting;

  if (loading) return (
    <div className="h-screen bg-zinc-950 flex flex-col items-center justify-center space-y-4">
      <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      <span className="text-zinc-500 text-sm font-medium animate-pulse">Initializing IDE...</span>
    </div>
  );

  return (
    <div className="h-screen flex flex-col bg-neutral-950 text-zinc-300 font-sans selection:bg-blue-500/20">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[100px]" style={{ willChange: "transform" }} />
      <div className="absolute bottom-[10%] right-[-5%] w-[600px] h-[600px] bg-cyan-600/5 rounded-full blur-[100px]" style={{ willChange: "transform" }} />

      <div className="flex-1 flex overflow-hidden">
        {/* LEFT PANEL */}
        <div className="w-[30%] flex flex-col border-r border-zinc-800/50 bg-zinc-950">
          <div className="h-12 flex items-center px-6 border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-2 text-sm font-medium text-zinc-100">
              <FileCode className="w-4 h-4 text-blue-500" />
              <span>Description</span>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-6">
            <h1 className="text-3xl font-bold text-white tracking-tight mb-4">{problem?.title}</h1>
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <span className={`px-2.5 py-1 rounded-md text-xs font-semibold tracking-wide border
                ${problem?.difficulty === 'EASY' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                  problem?.difficulty === 'MEDIUM' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                    'bg-rose-500/10 text-rose-400 border-rose-500/20'}`}>
                {problem?.difficulty}
              </span>
              {problem?.tags?.map((tag) => (
                <span key={tag} className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors cursor-default">#{tag}</span>
              ))}
            </div>
            <div className="prose prose-invert prose-zinc max-w-none text-sm leading-7 text-zinc-300">
              <p>{problem?.description}</p>
            </div>
            <div className="mt-10 space-y-6">
              {problem?.sample?.map((example, idx) => (
                <div key={idx} className="space-y-3">
                  <h3 className="text-sm font-semibold text-zinc-100 flex items-center gap-2">
                    <span className="flex items-center justify-center w-5 h-5 rounded bg-zinc-800 text-[10px] text-zinc-400">{idx + 1}</span>
                    Example
                  </h3>
                  <div className="bg-zinc-900/50 rounded-lg border border-zinc-800 overflow-hidden">
                    <div className="p-4 space-y-3 font-mono text-xs">
                      <div>
                        <span className="text-zinc-500 select-none block mb-1">Input</span>
                        <div className="text-zinc-200 bg-zinc-950 p-2 rounded border border-zinc-800/50">{example.stdin}</div>
                      </div>
                      <div>
                        <span className="text-zinc-500 select-none block mb-1">Output</span>
                        <div className="text-zinc-200 bg-zinc-950 p-2 rounded border border-zinc-800/50">{example.stdout}</div>
                      </div>
                      {example.explanation && (
                        <div className="pt-2 border-t border-zinc-800/50">
                          <span className="text-zinc-500 block mb-1">Explanation</span>
                          <span className="text-zinc-400 leading-relaxed">{example.explanation}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex-1 flex flex-col min-w-0 bg-gray-900">
          <div className="h-12 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between px-3">
            <div className="flex items-center">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 rounded-md border border-zinc-800 text-xs text-zinc-300">
                <Code2 size={14} className="text-blue-400" />
                <span className="font-medium">solution.{extFor(selectedLang)}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative group">
                <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 rounded-md transition-all">
                  <span>{prettyLabel(selectedLang)}</span>
                  <ChevronDown size={12} />
                </button>
                <div className="absolute right-0 top-full mt-1 w-32 bg-zinc-900 border border-zinc-800 rounded-md shadow-xl py-1 hidden group-hover:block z-50">
                  {Object.keys(templates).map(lang => (
                    <button
                      key={lang}
                      onClick={() => handleLanguageSwitch(lang)}
                      className={`w-full text-left px-3 py-2 text-xs hover:bg-zinc-800 ${selectedLang === lang ? 'text-blue-400' : 'text-zinc-400'}`}
                    >
                      {prettyLabel(lang)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-4 w-px bg-zinc-800 mx-1" />

              <button
                onClick={handleRunCode}
                disabled={isBusy}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-xs font-medium transition-all
                  ${isBusy
                    ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white shadow-lg shadow-blue-500/20'
                  }`}
              >
                {isRunning ? <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Play size={14} fill="currentColor" />}
                {isRunning ? 'Running...' : 'Run Code'}
              </button>

              <button
                onClick={handleSubmitCode}
                disabled={isBusy}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-xs font-medium transition-all
                  ${isBusy
                    ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white shadow-lg shadow-emerald-500/20'
                  }`}
              >
                {isSubmitting ? <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Send size={14} />}
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </div>

          {/* Code Editor Area */}
          <div className="flex-1 relative flex overflow-hidden">
            <div className="w-12 py-4 bg-zinc-950 border-r border-zinc-800/50 text-right pr-3 font-mono text-sm leading-6 select-none text-zinc-600">
              {code.split('\n').map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="flex-1 bg-zinc-950/50 text-zinc-300 p-4 font-mono text-sm leading-6 resize-none outline-none border-none focus:ring-0"
              spellCheck={false}
              style={{ tabSize: 2 }}
            />
          </div>

          {/* Console Panel */}
          <div className="h-[40%] bg-black border-t border-zinc-800 flex flex-col shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
            <div className="flex items-center justify-between px-4 h-10 border-b border-zinc-800 bg-zinc-900 select-none">
              <div className="flex gap-6 h-full">
                <button
                  onClick={() => setConsoleTab('results')}
                  className={`relative h-full flex items-center gap-2 text-xs font-medium transition-colors
                    ${consoleTab === 'results' ? 'text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'}`}
                >
                  <CheckCircle2 size={14} className={consoleTab === 'results' ? 'text-green-500' : ''} />
                  Test Results
                  {consoleTab === 'results' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-green-500 rounded-t-full" />}
                </button>
                <button
                  onClick={() => setConsoleTab('logs')}
                  className={`relative h-full flex items-center gap-2 text-xs font-medium transition-colors
                    ${consoleTab === 'logs' ? 'text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'}`}
                >
                  <Terminal size={14} className={consoleTab === 'logs' ? 'text-blue-500' : ''} />
                  Console Logs
                  {consoleTab === 'logs' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500 rounded-t-full" />}
                </button>
              </div>
              <div className="flex items-center gap-3 text-[10px] text-zinc-500 font-mono">
                {output && (
                  <>
                    <span className="flex items-center gap-1"><Cpu size={12} /> {output.runtime}</span>
                    <span className="flex items-center gap-1"><Layout size={12} /> {output.memory}</span>
                  </>
                )}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 font-mono text-xs bg-zinc-950">
              {consoleTab === 'results' && (
                <div className="h-full">
                  {!output && !isBusy && (
                    <div className="h-full flex flex-col items-center justify-center text-zinc-600">
                      <Terminal size={32} strokeWidth={1.5} className="mb-3 opacity-20" />
                      <p>Run your code to execute test cases.</p>
                    </div>
                  )}
                  {isBusy && (
                    <div className="h-full flex flex-col items-center justify-center text-zinc-500 gap-3">
                      <div className="w-6 h-6 border-2 border-zinc-700 border-t-blue-500 rounded-full animate-spin" />
                      <p className="animate-pulse">{isSubmitting ? 'Submitting...' : 'Compiling...'}</p>
                    </div>
                  )}
                  {output && (
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 mb-6">
                        <div className={`p-2 rounded-lg ${output.status === 'Accepted' ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
                          {output.status === 'Accepted' ? <Check size={20} className="text-green-500" /> : <XCircle size={20} className="text-red-500" />}
                        </div>
                        <div>
                          <div className={`text-lg font-bold ${output.status === 'Accepted' ? 'text-green-400' : 'text-red-400'}`}>{output.status}</div>
                          <div className="text-zinc-500">All test cases executed</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {output.cases.map((test, i) => (
                          <div key={i} className={`p-3 rounded-lg border transition-all ${test.passed ? 'bg-zinc-900/40 border-zinc-800 hover:border-zinc-700' : 'bg-red-950/10 border-red-900/30'}`}>
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-zinc-400 font-semibold">Case {i + 1}</span>
                              <span className={`text-[10px] px-2 py-0.5 rounded-full border ${test.passed ? 'border-green-500/20 text-green-400 bg-green-500/5' : 'border-red-500/20 text-red-400 bg-red-500/5'}`}>
                                {test.passed ? 'Passed' : 'Failed'}
                              </span>
                            </div>
                            <div className="space-y-2">
                              <div className="grid grid-cols-[50px_1fr] gap-2">
                                <span className="text-zinc-600">Input</span>
                                <span className="text-zinc-300 truncate font-mono bg-zinc-950 px-1.5 rounded">{test.input}</span>
                              </div>
                              <div className="grid grid-cols-[50px_1fr] gap-2">
                                <span className="text-zinc-600">Expect</span>
                                <span className="text-zinc-300 truncate font-mono bg-zinc-950 px-1.5 rounded">{test.expected}</span>
                              </div>
                              <div className="grid grid-cols-[50px_1fr] gap-2">
                                <span className="text-zinc-600">Output</span>
                                <span className={`${test.passed ? 'text-zinc-300' : 'text-red-300'} truncate font-mono bg-zinc-950 px-1.5 rounded`}>{test.output}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
              {consoleTab === 'logs' && (
                <div className="font-mono text-zinc-300 space-y-1">
                  <div className="flex items-center gap-2 text-zinc-500 mb-2 pb-2 border-b border-zinc-800/50">
                    <Terminal size={12} />
                    <span>Shell Output</span>
                  </div>
                  {consoleLogs.length === 0 ? (
                    <span className="text-zinc-600 italic">No output...</span>
                  ) : (
                    consoleLogs.map((log, i) => (
                      <div key={i} className="break-words border-l-2 border-zinc-800 pl-2 ml-1 hover:border-zinc-600 transition-colors">
                        {log}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="h-6 bg-zinc-950 border-t border-zinc-800 flex items-center justify-between px-3 text-[10px] text-zinc-600 select-none z-20">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 hover:text-zinc-400 cursor-pointer"><Bug size={10} /> Report Bug</span>
        </div>
        <div className="flex items-center gap-3">
          <span>Ln {code.split('\n').length}, Col 1</span>
          <span>UTF-8</span>
          <span>{prettyLabel(selectedLang)}</span>
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;
