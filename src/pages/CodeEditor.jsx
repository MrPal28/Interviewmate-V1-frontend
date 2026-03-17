
import { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Play, FileCode, ChevronDown, CheckCircle2,
  Terminal, Cpu, Layout, Bug,
  Code2, Check, XCircle, Send,
  BookOpen, Code, ArrowLeft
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


const COLORS = {
  keyword: '#c678dd',   // purple
  string: '#98c379',   // green
  comment: '#5c6370',   // grey  (italic)
  number: '#d19a66',   // orange
  fnCall: '#61afef',   // blue
  className: '#e5c07b',   // yellow
  builtin: '#e06c75',   // red-pink
  operator: '#56b6c2',   // cyan
  bracket: '#abb2bf',   // light grey
  plain: '#abb2bf',   // default text
};


const LANG_DICTS = {
  JAVASCRIPT: {
    keywords: new Set([
      'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while',
      'do', 'switch', 'case', 'break', 'continue', 'new', 'delete', 'typeof',
      'instanceof', 'in', 'of', 'class', 'extends', 'import', 'export', 'default',
      'from', 'async', 'await', 'try', 'catch', 'finally', 'throw', 'this', 'super',
      'static', 'null', 'undefined', 'true', 'false', 'void', 'yield', 'get', 'set',
    ]),
    builtins: new Set([
      'console', 'Math', 'Array', 'Object', 'String', 'Number', 'Boolean', 'Date',
      'RegExp', 'Error', 'Promise', 'Map', 'Set', 'WeakMap', 'WeakSet', 'JSON',
      'parseInt', 'parseFloat', 'isNaN', 'isFinite', 'setTimeout', 'setInterval',
      'clearTimeout', 'clearInterval', 'fetch', 'window', 'document', 'process',
      'Symbol', 'Proxy', 'Reflect', 'globalThis', 'module', 'require', 'exports',
    ]),
  },
  PYTHON: {
    keywords: new Set([
      'def', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'not', 'and', 'or',
      'import', 'from', 'as', 'class', 'pass', 'break', 'continue', 'try', 'except',
      'finally', 'raise', 'with', 'lambda', 'yield', 'global', 'nonlocal', 'del',
      'None', 'True', 'False', 'is', 'assert', 'async', 'await',
    ]),
    builtins: new Set([
      'print', 'len', 'range', 'enumerate', 'zip', 'map', 'filter', 'sorted',
      'reversed', 'list', 'dict', 'set', 'tuple', 'int', 'str', 'float', 'bool',
      'type', 'isinstance', 'hasattr', 'getattr', 'setattr', 'input', 'open',
      'super', 'property', 'classmethod', 'staticmethod', 'abs', 'max', 'min',
      'sum', 'round', 'repr', 'id', 'hash', 'iter', 'next', 'callable',
    ]),
  },
  JAVA: {
    keywords: new Set([
      'public', 'private', 'protected', 'class', 'interface', 'extends', 'implements',
      'new', 'return', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'break',
      'continue', 'static', 'final', 'void', 'int', 'long', 'double', 'float',
      'boolean', 'char', 'byte', 'short', 'import', 'package', 'this', 'super',
      'null', 'true', 'false', 'try', 'catch', 'finally', 'throw', 'throws',
      'abstract', 'enum', 'instanceof', 'synchronized', 'volatile', 'native',
      'transient', 'strictfp', 'default', 'assert',
    ]),
    builtins: new Set([
      'System', 'Math', 'String', 'Integer', 'Double', 'Float', 'Boolean', 'Character',
      'StringBuilder', 'StringBuffer', 'Arrays', 'ArrayList', 'LinkedList',
      'HashMap', 'HashSet', 'TreeMap', 'TreeSet', 'List', 'Map', 'Set', 'Queue',
      'Collections', 'Objects', 'Optional', 'Stream', 'Collectors', 'Iterator',
    ]),
  },
  CPP: {
    keywords: new Set([
      'int', 'long', 'short', 'char', 'float', 'double', 'bool', 'void', 'auto',
      'const', 'static', 'return', 'if', 'else', 'for', 'while', 'do', 'switch',
      'case', 'break', 'continue', 'class', 'struct', 'public', 'private',
      'protected', 'new', 'delete', 'namespace', 'using', 'template', 'typename',
      'virtual', 'override', 'nullptr', 'true', 'false', 'this', 'try', 'catch',
      'throw', 'enum', 'typedef', 'inline', 'extern', 'unsigned', 'signed',
      'volatile', 'register', 'explicit', 'friend', 'operator', 'sizeof',
      'mutable', 'constexpr', 'noexcept', 'decltype',
    ]),
    builtins: new Set([
      'cout', 'cin', 'endl', 'cerr', 'vector', 'string', 'map', 'set', 'pair',
      'unordered_map', 'unordered_set', 'deque', 'queue', 'stack', 'list',
      'array', 'sort', 'find', 'begin', 'end', 'push_back', 'pop_back', 'size',
      'empty', 'insert', 'erase', 'clear', 'max', 'min', 'abs', 'swap', 'make_pair',
      'printf', 'scanf', 'sprintf', 'strlen', 'strcmp', 'strcpy',
    ]),
  },
};

// Fallback for unknown langs
const EMPTY_DICT = { keywords: new Set(), builtins: new Set() };
function syntaxHighlight(code, langId) {
  const normalised = langId === 'C++' ? 'CPP' : (langId || 'JAVASCRIPT');
  const { keywords, builtins } = LANG_DICTS[normalised] || EMPTY_DICT;
  const isPython = normalised === 'PYTHON';

  // HTML-escape helper
  const esc = (s) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // Span helper
  const span = (color, text, italic = false) =>
    `<span style="color:${color}${italic ? ';font-style:italic' : ''}">${esc(text)}</span>`;

  let out = '';
  let i = 0;
  const len = code.length;

  while (i < len) {
    const ch = code[i];
    const ch2 = code[i + 1];

    // ── Single-line comment: // …  (JS/Java/C++)
    if (!isPython && ch === '/' && ch2 === '/') {
      const nl = code.indexOf('\n', i);
      const tok = nl === -1 ? code.slice(i) : code.slice(i, nl);
      out += span(COLORS.comment, tok, true);
      i += tok.length;
      continue;
    }

    // ── Python comment: # …
    if (isPython && ch === '#') {
      const nl = code.indexOf('\n', i);
      const tok = nl === -1 ? code.slice(i) : code.slice(i, nl);
      out += span(COLORS.comment, tok, true);
      i += tok.length;
      continue;
    }

    // ── Block comment: /* … */
    if (!isPython && ch === '/' && ch2 === '*') {
      const close = code.indexOf('*/', i + 2);
      const tok = close === -1 ? code.slice(i) : code.slice(i, close + 2);
      out += span(COLORS.comment, tok, true);
      i += tok.length;
      continue;
    }

    // ── Python triple-quoted strings: """ … """ or ''' … '''
    if (isPython && (
      (ch === '"' && code[i + 1] === '"' && code[i + 2] === '"') ||
      (ch === "'" && code[i + 1] === "'" && code[i + 2] === "'")
    )) {
      const q = ch.repeat(3);
      const end = code.indexOf(q, i + 3);
      const tok = end === -1 ? code.slice(i) : code.slice(i, end + 3);
      out += span(COLORS.string, tok);
      i += tok.length;
      continue;
    }

    // ── Template literal: ` … `  (JS)
    if (!isPython && ch === '`') {
      let j = i + 1;
      while (j < len) {
        if (code[j] === '\\') { j += 2; continue; }
        if (code[j] === '`') { j++; break; }
        j++;
      }
      out += span(COLORS.string, code.slice(i, j));
      i = j;
      continue;
    }

    // ── Regular string: " … " or ' … '
    if (ch === '"' || ch === "'") {
      const q = ch;
      let j = i + 1;
      while (j < len && code[j] !== q && code[j] !== '\n') {
        if (code[j] === '\\') j++;
        j++;
      }
      out += span(COLORS.string, code.slice(i, j + 1));
      i = j + 1;
      continue;
    }

    // ── Preprocessor directive: #include, #define … (C++)
    if (!isPython && ch === '#' && normalised === 'CPP') {
      const nl = code.indexOf('\n', i);
      const tok = nl === -1 ? code.slice(i) : code.slice(i, nl);
      out += span(COLORS.keyword, tok);
      i += tok.length;
      continue;
    }

    // ── Number literal
    if (/[0-9]/.test(ch) && (i === 0 || !/[a-zA-Z_$]/.test(code[i - 1]))) {
      let j = i;
      // hex
      if (ch === '0' && (code[j + 1] === 'x' || code[j + 1] === 'X')) {
        j += 2;
        while (j < len && /[0-9a-fA-F_]/.test(code[j])) j++;
      } else {
        while (j < len && /[0-9_.eEbBoO]/.test(code[j])) j++;
      }
      out += span(COLORS.number, code.slice(i, j));
      i = j;
      continue;
    }

    // ── Identifier: keyword / builtin / function call / ClassName / plain
    if (/[a-zA-Z_$]/.test(ch)) {
      let j = i;
      while (j < len && /[a-zA-Z0-9_$]/.test(code[j])) j++;
      const word = code.slice(i, j);

      // peek past whitespace to detect '('
      let k = j;
      while (k < len && (code[k] === ' ' || code[k] === '\t')) k++;
      const isCall = code[k] === '(';
      const isUpper = /^[A-Z]/.test(word) && word.length > 1;

      if (keywords.has(word)) {
        out += span(COLORS.keyword, word);
      } else if (builtins.has(word)) {
        out += span(COLORS.builtin, word);
      } else if (isCall && !keywords.has(word)) {
        out += span(COLORS.fnCall, word);
      } else if (isUpper) {
        out += span(COLORS.className, word);
      } else {
        out += span(COLORS.plain, word);
      }
      i = j;
      continue;
    }

    // ── Operator
    if (/[+\-*/%=<>!&|^~?:;,.]/.test(ch)) {
      out += span(COLORS.operator, ch);
      i++;
      continue;
    }

    // ── Bracket / delimiter
    if (/[{}()[\]]/.test(ch)) {
      out += span(COLORS.bracket, ch);
      i++;
      continue;
    }

    // ── Anything else (whitespace, newlines, @, etc.)
    out += esc(ch);
    i++;
  }

  return out;
}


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

  const lineNumbersRef = useRef(null);
  const textareaRef = useRef(null);
  const highlightRef = useRef(null);   // ← NEW: highlight overlay

  // UI states
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState('problem');

  const navigate = useNavigate();

  // ── Memoised highlighted HTML (only recalculates when code/lang changes)
  const highlightedHtml = useMemo(
    () => syntaxHighlight(code, selectedLang) + '\n',
    [code, selectedLang]
  );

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
        console.error('Error fetching problem:', error);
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
    if (window.innerWidth < 1024) setMobileTab('console');

    serviceFn(
      { problemId, languageId: selectedLang || 'JAVASCRIPT', sourceCode: code },
      (type, data) => {
        if (type === 'log' || type === 'stdout') {
          setConsoleLogs((prev) => [...prev, data.message || JSON.stringify(data)]);
        }

        if (type === 'COMPLETED') {
          const verdictMap = {
            ACCEPTED: 'Accepted',
            WRONG_ANSWER: 'Wrong Answer',
            TIME_LIMIT_EXCEEDED: 'Time Limit Exceeded',
            RUNTIME_ERROR: 'Runtime Error',
            COMPILATION_ERROR: 'Compilation Error',
          };

          setOutput({
            status: verdictMap[data.verdict] ?? data.verdict ?? 'Unknown',
            runtime: data.runtime || '—',
            memory: data.memory || '—',
            cases: (data.results || []).map((r) => ({
              passed: r.passed,
              input: r.input ?? `Case ${r.index + 1}`,
              expected: r.expected,
              output: r.actual,
            })),
          });
          setConsoleTab('results');
        }
      },
      (err) => {
        setConsoleLogs((prev) => [...prev, `Error: ${err.message}`]);
        setRunningState(false);
      },
      () => setRunningState(false)
    );
  };

  const handleRunCode = () => handleSSE(runCodeService, setIsRunning);
  const handleSubmitCode = () => handleSSE(submitCode, setIsSubmitting);

  const handleLanguageSwitch = (newLang) => {
    setIsLangMenuOpen(false);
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

  // ── Sync line-numbers AND highlight layer on scroll
  const handleScroll = () => {
    const ta = textareaRef.current;
    if (!ta) return;
    if (lineNumbersRef.current) {
      lineNumbersRef.current.scrollTop = ta.scrollTop;
    }
    if (highlightRef.current) {
      highlightRef.current.scrollTop = ta.scrollTop;
      highlightRef.current.scrollLeft = ta.scrollLeft;
    }
  };

  const isBusy = isRunning || isSubmitting;

  // ─────────────────────────────────────────────
  // Loading screen
  // ─────────────────────────────────────────────
  if (loading) return (
    <div className="h-screen bg-zinc-950 flex flex-col items-center justify-center space-y-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/10 blur-[80px] rounded-full" />
      <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin z-10" />
      <span className="text-zinc-400 text-sm font-medium animate-pulse z-10">Initializing IDE...</span>
    </div>
  );

  // ─────────────────────────────────────────────
  // Shared font/spacing constants (keep textarea
  // and highlight div pixel-perfect identical)
  // ─────────────────────────────────────────────
  const EDITOR_STYLE = {
    fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Monaco, Consolas, monospace',
    fontSize: '13px',
    lineHeight: '1.6rem',
    tabSize: 2,
    padding: '1rem',
    letterSpacing: 0,
  };

  return (
    <div className="h-screen flex flex-col bg-neutral-950 text-zinc-300 font-sans selection:bg-blue-500/20 overflow-hidden relative">
      {/* Background Ambience */}
      <div className="absolute top-[5%] left-[-5%] w-125 h-125 bg-indigo-900/20 rounded-full blur-[100px] pointer-events-none" style={{ willChange: "transform" }} />
      <div className="absolute bottom-[1%] right-[15%] w-150 h-150 bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" style={{ willChange: "transform" }} />
      <div className="absolute top-[3%] right-[5%] w-100 h-175 bg-indigo-500/10 rounded-full blur-[130px] pointer-events-none" style={{ willChange: "transform" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-md h-112 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" style={{ willChange: "transform" }} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden z-10 relative">

        {/* ════════════════════════════════════════
            LEFT PANEL – Problem Description
        ════════════════════════════════════════ */}
        <div className={`w-full lg:w-[35%] xl:w-[30%] flex-col border-r border-zinc-800/50 bg-zinc-950/80 backdrop-blur-xl 
          ${mobileTab === 'problem' ? 'flex' : 'hidden lg:flex'} h-full`}
        >
          <div className="h-14 flex items-center px-6 border-b border-zinc-800/50 bg-zinc-900/50">
            <button
              onClick={() => navigate('/coding-problem-list')}
              className="mr-4 p-1 rounded-md hover:bg-zinc-800 transition"
            >
              <ArrowLeft className="w-5 h-5 text-zinc-300" />
            </button>
            <div className="flex items-center gap-2 text-sm font-medium text-zinc-100">
              <FileCode className="w-4 h-4 text-blue-500" />
              <span>Description</span>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent no-scrollbar">
            <h1 className="text-2xl lg:text-3xl font-bold text-white tracking-tight mb-4">{problem?.title}</h1>
            <div className="flex flex-wrap items-center gap-2 mb-8">
              <span className={`px-2.5 py-1 rounded-md text-xs font-semibold tracking-wide border
                ${problem?.difficulty === 'EASY' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                  problem?.difficulty === 'MEDIUM' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                    'bg-rose-500/10 text-rose-400 border-rose-500/20'}`}>
                {problem?.difficulty}
              </span>
              {problem?.tags?.map((tag) => (
                <span key={tag} className="px-2 py-1 bg-zinc-900 border border-zinc-800 rounded-md text-xs text-zinc-400 hover:text-zinc-300 transition-colors cursor-default">
                  {tag}
                </span>
              ))}
            </div>
            <div className="prose prose-invert prose-zinc max-w-none text-sm leading-7 text-zinc-400">
              <p>{problem?.description}</p>
            </div>
            <div className="mt-10 space-y-6">
              {problem?.sample?.map((example, idx) => (
                <div key={idx} className="space-y-3">
                  <h3 className="text-sm font-semibold text-zinc-100 flex items-center gap-2">
                    <span className="flex items-center justify-center w-5 h-5 rounded-md bg-zinc-800 border border-zinc-700 text-[10px] text-zinc-300">{idx + 1}</span>
                    Example
                  </h3>
                  <div className="bg-zinc-900/40 rounded-lg border border-zinc-800/60 overflow-hidden backdrop-blur-sm">
                    <div className="p-4 space-y-3 font-mono text-xs">
                      <div>
                        <span className="text-zinc-500 select-none block mb-1.5 font-sans">Input</span>
                        <div className="text-zinc-300 bg-zinc-950 p-2.5 rounded-md border border-zinc-800/50 break-all">{example.stdin}</div>
                      </div>
                      <div>
                        <span className="text-zinc-500 select-none block mb-1.5 font-sans">Output</span>
                        <div className="text-zinc-300 bg-zinc-950 p-2.5 rounded-md border border-zinc-800/50 break-all">{example.stdout}</div>
                      </div>
                      {example.explanation && (
                        <div className="pt-3 mt-3 border-t border-zinc-800/50">
                          <span className="text-zinc-500 block mb-1.5 font-sans">Explanation</span>
                          <span className="text-zinc-400 leading-relaxed font-sans block">{example.explanation}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ════════════════════════════════════════
            RIGHT PANEL – Editor + Console
        ════════════════════════════════════════ */}
        <div className={`w-full lg:flex-1 flex-col min-w-0 bg-zinc-950/50 backdrop-blur-md ${mobileTab !== 'problem' ? 'flex' : 'hidden lg:flex'} h-full`}>

          {/* ── Editor Toolbar ── */}
          <div className={`h-14 bg-zinc-950 border-b border-zinc-800/80 flex items-center justify-between px-2 lg:px-4 shrink-0
            ${mobileTab === 'console' ? 'hidden lg:flex' : 'flex'}`}>
            <div className="flex items-center">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900/80 rounded-md border border-zinc-800/80 text-xs text-zinc-300 backdrop-blur-sm shadow-sm">
                <Code2 size={14} className="text-blue-400" />
                <span className="font-medium hidden sm:inline">solution.{extFor(selectedLang)}</span>
                <span className="font-medium sm:hidden">.{extFor(selectedLang)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 lg:gap-3">
              {/* Language Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-md transition-all shadow-sm"
                >
                  <span>{prettyLabel(selectedLang)}</span>
                  <ChevronDown size={12} className={`transition-transform duration-200 ${isLangMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {isLangMenuOpen && (
                  <div className="fixed inset-0 z-40" onClick={() => setIsLangMenuOpen(false)} />
                )}

                <div className={`absolute right-0 top-full mt-2 w-36 bg-zinc-900/95 backdrop-blur-xl border border-zinc-800 rounded-md shadow-2xl py-1 z-50 transform transition-all duration-200 origin-top-right
                  ${isLangMenuOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'}`}>
                  {Object.keys(templates).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => handleLanguageSwitch(lang)}
                      className={`w-full text-left px-4 py-2 text-xs transition-colors hover:bg-zinc-800/80
                        ${selectedLang === lang ? 'text-blue-400 bg-blue-500/5' : 'text-zinc-300'}`}
                    >
                      {prettyLabel(lang)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-5 w-px bg-zinc-800 mx-1 hidden sm:block" />

              <button
                onClick={handleRunCode}
                disabled={isBusy}
                className={`flex items-center justify-center gap-2 px-3 lg:px-4 py-1.5 rounded-md text-xs font-semibold transition-all shadow-sm
                  ${isBusy
                    ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                    : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700'}`}
              >
                {isRunning
                  ? <div className="w-3.5 h-3.5 border-2 border-zinc-400 border-t-zinc-100 rounded-full animate-spin" />
                  : <Play size={14} className="text-zinc-300" />}
                <span className="hidden sm:inline">{isRunning ? 'Running...' : 'Run'}</span>
              </button>

              <button
                onClick={handleSubmitCode}
                disabled={isBusy}
                className={`flex items-center justify-center gap-2 px-3 lg:px-4 py-1.5 rounded-md text-xs font-semibold transition-all
                  ${isBusy
                    ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-800'
                    : 'bg-linear-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white shadow-[0_0_15px_rgba(16,185,129,0.2)] border border-emerald-500/50'}`}
              >
                {isSubmitting
                  ? <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  : <Send size={14} />}
                <span className="hidden sm:inline">{isSubmitting ? 'Submitting...' : 'Submit'}</span>
              </button>
            </div>
          </div>

          <div className={`flex-1 relative flex overflow-hidden ${mobileTab === 'console' ? 'hidden lg:flex' : 'flex'}`}>

            {/* ── Line Numbers ── */}
            <div
              ref={lineNumbersRef}
              className="shrink-0 w-12 bg-zinc-950/80 border-r border-zinc-800/50 text-right select-none text-zinc-600 overflow-hidden"
              style={{
                ...EDITOR_STYLE,
                padding: '1rem 0.625rem 1rem 0',
                overflowX: 'hidden',
              }}
            >
              {code.split('\n').map((_, idx) => (
                <div key={idx} style={{ lineHeight: EDITOR_STYLE.lineHeight }}>{idx + 1}</div>
              ))}
            </div>

            {/* ── Editor Wrapper (relative container) ── */}
            <div className="flex-1 relative overflow-hidden">
              <div
                ref={highlightRef}
                aria-hidden="true"
                className="absolute inset-0 overflow-auto pointer-events-none whitespace-pre"
                style={{
                  ...EDITOR_STYLE,
                  // Hide the scrollbar visually but keep it scrollable via JS
                  scrollbarWidth: 'none',          // Firefox
                  msOverflowStyle: 'none',         // IE/Edge
                  color: COLORS.plain,
                  background: 'transparent',
                  // Ensure line-height matches textarea exactly
                  wordSpacing: 'normal',
                  wordBreak: 'normal',
                  overflowWrap: 'normal',
                }}
                // WebKit scrollbar hidden via global CSS injection (once)
                dangerouslySetInnerHTML={{ __html: highlightedHtml }}
              />

              <textarea
                ref={textareaRef}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onScroll={handleScroll}
                wrap="off"
                spellCheck={false}
                autoCorrect="off"
                autoCapitalize="off"
                className="absolute inset-0 w-full h-full resize-none outline-none border-none focus:ring-0 overflow-auto whitespace-pre bg-transparent no-scrollbar"
                style={{
                  ...EDITOR_STYLE,
                  color: 'transparent',
                  caretColor: '#e4e4e7',    // zinc-200 – visible cursor
                  WebkitTextFillColor: 'transparent', // Safari
                  wordSpacing: 'normal',
                  wordBreak: 'normal',
                  overflowWrap: 'normal',
                }}
              />
            </div>
          </div>

          {/* ════════════════════════════════════════
              CONSOLE PANEL
          ════════════════════════════════════════ */}
          <div className={`bg-zinc-950/95 border-t border-zinc-800/80 flex-col shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.5)] backdrop-blur-xl shrink-0 transition-all duration-300
            ${mobileTab === 'console' ? 'flex flex-1 absolute inset-0 z-20 lg:relative lg:inset-auto' : 'hidden lg:flex h-[40%] max-h-125 min-h-62'}`}
          >
            {/* Header / Tabs */}
            <div className="flex items-center justify-between px-4 h-12 border-b border-zinc-800/80 bg-zinc-900/40 select-none shrink-0">
              <div className="flex gap-6 h-full">
                <button
                  onClick={() => setConsoleTab('results')}
                  className={`relative h-full flex items-center gap-2 text-xs font-semibold transition-colors
                  ${consoleTab === 'results' ? 'text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'}`}
                >
                  <CheckCircle2 size={15} className={consoleTab === 'results' ? 'text-emerald-500' : ''} />
                  Test Results
                  {consoleTab === 'results' && (
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-emerald-500 rounded-t-full shadow-[0_-2px_10px_rgba(16,185,129,0.4)]" />
                  )}
                </button>
              </div>
            </div>

            {/* Content Container */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 font-mono text-xs bg-zinc-950/60 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
              {consoleTab === 'results' && (
                <div className="h-full">
                  {/* Empty State */}
                  {!output && !isBusy && (
                    <div className="h-full flex flex-col items-center justify-center text-zinc-500 gap-4">
                      <div className="p-4 bg-zinc-900/40 rounded-2xl border border-zinc-800/30">
                        <Terminal size={40} strokeWidth={1.2} className="opacity-30" />
                      </div>
                      <p className="text-zinc-400 font-sans text-sm">Run your code to execute test cases.</p>
                    </div>
                  )}

                  {/* Loading State */}
                  {isBusy && (
                    <div className="h-full flex flex-col items-center justify-center text-zinc-400 gap-4">
                      <div className="relative">
                        <div className="w-10 h-10 border-[3px] border-zinc-800 rounded-full" />
                        <div className="w-10 h-10 border-[3px] border-transparent border-t-blue-500 rounded-full animate-spin absolute top-0 left-0 shadow-[0_0_15px_rgba(59,130,246,0.3)]" />
                      </div>
                      <p className="animate-pulse font-sans text-sm tracking-wide">
                        {isSubmitting ? 'Submitting solution...' : 'Compiling & running...'}
                      </p>
                    </div>
                  )}

                  {/* Results State */}
                  {output && (
                    <div className="space-y-6 max-w-7xl mx-auto">
                      {/* Status Banner */}
                      <div className={`flex flex-col sm:flex-row sm:items-center gap-4 p-5 rounded-2xl border backdrop-blur-md
                        ${output.status === 'Accepted'
                          ? 'bg-emerald-500/5 border-emerald-500/20 shadow-[0_4px_30px_rgba(16,185,129,0.05)]'
                          : 'bg-red-500/5 border-red-500/20 shadow-[0_4px_30px_rgba(239,68,68,0.05)]'}`}
                      >
                        <div className={`self-start sm:self-auto p-3 rounded-xl shadow-lg 
                          ${output.status === 'Accepted' ? 'bg-emerald-500/10' : 'bg-red-500/10'}`}
                        >
                          {output.status === 'Accepted'
                            ? <Check size={28} className="text-emerald-500" />
                            : <XCircle size={28} className="text-red-500" />}
                        </div>
                        <div>
                          <div className={`text-2xl font-bold font-sans tracking-tight 
                            ${output.status === 'Accepted' ? 'text-emerald-400' : 'text-red-400'}`}
                          >
                            {output.status}
                          </div>
                          <div className="text-zinc-400 text-sm mt-1 font-sans">
                            Execution completed across all test cases.
                          </div>
                        </div>
                      </div>

                      {/* Test Cases Grid */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {output.cases.map((test, i) => (
                          <div key={i} className={`flex flex-col p-5 rounded-2xl border backdrop-blur-sm transition-all duration-300 
                            ${test.passed
                              ? 'bg-zinc-900/30 border-zinc-800/60 hover:border-zinc-700/80 hover:bg-zinc-900/50'
                              : 'bg-red-950/10 border-red-900/30 hover:border-red-800/40 hover:bg-red-950/20'}`}
                          >
                            {/* Card Header */}
                            <div className="flex items-center justify-between mb-5">
                              <span className="text-zinc-200 font-bold font-sans tracking-wide text-sm">
                                Case {i + 1}
                              </span>
                              <span className={`text-[10px] px-3 py-1 rounded-full border font-bold uppercase tracking-widest
                                ${test.passed
                                  ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10'
                                  : 'border-red-500/30 text-red-400 bg-red-500/10'}`}
                              >
                                {test.passed ? 'Passed' : 'Failed'}
                              </span>
                            </div>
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

      {/* ── Mobile Tab Bar ── */}
      <div className="lg:hidden h-14 bg-zinc-950 border-t border-zinc-800 flex items-center justify-around z-50 shrink-0">
        <button
          onClick={() => setMobileTab('problem')}
          className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${mobileTab === 'problem' ? 'text-blue-400' : 'text-zinc-500'}`}
        >
          <BookOpen size={18} />
          <span className="text-[10px] font-medium">Problem</span>
        </button>
        <button
          onClick={() => setMobileTab('editor')}
          className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${mobileTab === 'editor' ? 'text-blue-400' : 'text-zinc-500'}`}
        >
          <Code size={18} />
          <span className="text-[10px] font-medium">Editor</span>
        </button>
        <button
          onClick={() => setMobileTab('console')}
          className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${mobileTab === 'console' ? 'text-blue-400' : 'text-zinc-500'}`}
        >
          <Terminal size={18} />
          <span className="text-[10px] font-medium">Console</span>
        </button>
      </div>

      {/* ── Desktop Footer ── */}
      <div className="hidden lg:flex h-7 bg-zinc-950/80 backdrop-blur-md border-t border-zinc-800/80 items-center justify-between px-4 text-[11px] text-zinc-500 select-none z-20 shrink-0">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 hover:text-zinc-300 transition-colors cursor-pointer"><Bug size={12} /> Report Bug</span>
        </div>
        <div className="flex items-center gap-4 font-mono">
          <span>Ln {code.split('\n').length}</span>
          <span>UTF-8</span>
          <span>{prettyLabel(selectedLang)}</span>
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;