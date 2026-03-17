
import { useState } from 'react';
import axios from 'axios';
import Navbar from '../layout/NavBar';
import { getInterviewQuestions } from '../services/InterviewConfigUploadService';
import { useNavigate } from 'react-router-dom';

const InterviewConfiguration = () => {
    const CLOUDINARY_URL = import.meta.env.VITE_CLOUDINARY_URL;
    const UPLOAD_PRESET = import.meta.env.VITE_UPLOAD_PRESET;
    const navigate = useNavigate();

    const [useResume, setUseResume] = useState(null);
    const [selectedFileName, setSelectedFileName] = useState("");
    const [formData, setFormData] = useState({
        topics: '',
        numQuestions: 10,
        level: 'easy',
        file: null,
    });

    const [uploading, setUploading] = useState(false);
    const [fetching, setFetching] = useState(false);
    const [progress, setProgress] = useState(0);
    const [uploadError, setUploadError] = useState(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const uploadToCloudinary = async (fileToUpload) => {
        setUploading(true);
        setProgress(0);
        setUploadError(null);

        const fd = new FormData();
        fd.append('file', fileToUpload);
        fd.append('upload_preset', UPLOAD_PRESET);
        fd.append('resource_type', 'auto');

        try {
            const response = await axios.post(CLOUDINARY_URL, fd, {
                onUploadProgress: (progressEvent) => {
                    if (progressEvent.total) {
                        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                        setProgress(percentCompleted);
                    }
                }
            });

            const uploadedUrl = response.data?.secure_url || null;
            setUploading(false);
            setProgress(100);
            return uploadedUrl;
        } catch (err) {
            console.error('upload failed:', err.response?.data || err.message);
            setUploadError(err.response?.data?.error?.message || 'Upload failed. Check upload settings.');
            setUploading(false);
            setProgress(0);
            return null;
        }
    };

    const handleFileChange = async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;

        if (file.type !== 'application/pdf') {
            setUploadError('Only PDF files are allowed.');
            return;
        }

        setSelectedFileName(file.name);
        const uploadedUrl = await uploadToCloudinary(file);
        setFormData((prev) => ({ ...prev, file: uploadedUrl }));
    };

    const handleSubmit = async (e) => {
        setFetching(true);
        e.preventDefault();
        if (useResume === 'yes' && uploading) {
            alert("Transmission in progress. Please wait.");
            setFetching(false);
            return;
        }

        const resumeUrl = useResume === 'yes' ? (formData.file ?? 'yes') : 'NO';
        let finalData = {
            resumeUrl,
            specificQuestionRequirement: useResume !== 'yes',
            subjectOrTopic: useResume === 'yes' ? [] : formData.topics.split(',').map(t => t.trim()).filter(t => t !== ""),
            numberOfQuestions: parseInt(formData.numQuestions),
            level: formData.level
        };

        localStorage.setItem('interviewConfig', JSON.stringify(finalData));

        try {
            const payload = JSON.stringify(finalData);
            const response = await getInterviewQuestions(payload);
            localStorage.setItem('interviewData', JSON.stringify(response));
            setFetching(false);
            navigate('/interview')
        } catch (error) {
            console.log(`Gattin an error while faching the interview data:\n ${error}`);
        }
    };

    return (
        <>
            <Navbar MainButtonText={'Back'} MainButtonRoute={'/command-center'} />
            <div className="min-h-screen no-scrollbar bg-sky-900/10 text-gray-200 font-sans selection:bg-emerald-500/30 flex items-center justify-center p-3 md:p-6 relative overflow-x-hidden">
                {/* Dot Grid Background */}
                <div className="absolute inset-0 opacity-[0.035]"
                    style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

                {/* Ambient Glows */}
                <div className="absolute top-[-20%] left-[-10%] w-125 h-125 bg-emerald-900/20 blur-[120px] rounded-full pointer-events-none" />
                <div className="absolute bottom-[20%] right-[-10%] w-125 h-125 bg-teal-900/15 blur-[120px] rounded-full pointer-events-none" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-175 h-75 bg-emerald-950/30 blur-[100px] rounded-full pointer-events-none" />
                <div className="max-w-7xl w-full pt-22 z-10">

                    {/* Header */}
                    <div className="mb-8 px-1 relative flex items-center justify-center md:justify-end">

                        {/* Centered Header */}
                        <div className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap">
                            <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white text-center">
                                Interview <span className="text-emerald-400">Configuration</span>
                            </h1>
                        </div>

                        {/* Right-aligned Status Indicator */}
                        <div className="hidden md:flex items-center gap-2 relative z-10">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="text-[10px] text-emerald-400/70 font-mono tracking-widest uppercase">
                                System Online
                            </span>
                        </div>

                    </div>

                    {/* Main Card */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-0 rounded-2xl overflow-hidden border border-white/6 shadow-2xl shadow-black/60"
                        style={{ background: 'linear-gradient(135deg, #0d1117 0%, #0a0e14 100%)' }}>

                        {/* Left Panel */}
                        <div className="md:col-span-4 p-6 md:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/6 relative"
                            style={{ background: 'linear-gradient(180deg, #0d1117 0%, #090c11 100%)' }}>

                            {/* Vertical accent line */}
                            <div className="absolute top-8 bottom-8 left-0 w-1 bg-linear-to-b from-transparent via-emerald-500/40 to-transparent" />
                            <div>
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                                        <div className="w-2 h-2 rounded-sm bg-emerald-400" />
                                    </div>
                                    <h2 className="text-xs font-bold text-white/50 uppercase tracking-[0.25em]">Reminder!</h2>
                                </div>

                                <ul className="space-y-6">
                                    {[
                                        { num: "01", text: "Initialize session by selecting data source." },
                                        { num: "02", text: "PDF optimization required for parsing." },
                                        { num: "03", text: "Define difficulty parameters and number of Questions." },
                                        { num: "04", text: "Please ensure that you do not switch tabs or minimize the browser during the interview." },
                                        { num: "05", text: "Please ensure you do not refresh the page or perform any right‑click actions during the interview." }
                                    ].map(({ num, text }) => (
                                        <li key={num} className="group flex gap-4 items-start">
                                            <span className="font-mono text-[11px] text-emerald-500/60 mt-0.5 shrink-0 pt-px">{num}</span>
                                            <div className="flex-1">
                                                <div className="w-0 group-hover:w-full h-px bg-emerald-500/20 transition-all duration-500 mb-2" />
                                                <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300 leading-relaxed">{text}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Notice Box */}
                            <div className="mt-10 p-4 rounded-xl border relative overflow-hidden"
                                style={{ background: 'rgba(16,185,129,0.03)', borderColor: 'rgba(16,185,129,0.1)' }}>
                                <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-emerald-500/30 to-transparent" />
                                {uploadError ? (
                                    <div className="flex items-start gap-2">
                                        <span className="text-red-400 text-xs font-mono mt-0.5">⚠</span>
                                        <p className="text-xs text-red-400 font-mono uppercase tracking-tight animate-pulse">{uploadError}</p>
                                    </div>
                                ) : (
                                    <p className="text-[11px] text-gray-500 leading-relaxed italic">
                                        If you violate the above rules, it will be considered malpractice and the interview session will end immediately.
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Right Panel */}
                        <div className="md:col-span-8 p-6 md:p-8">
                            <form onSubmit={handleSubmit} className="space-y-7">

                                {/* Source Selection */}
                                <div className="space-y-3">
                                    <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-600">Data Source</label>
                                    <div className="grid grid-cols-2 gap-3 pt-1">
                                        {[
                                            { val: 'yes', label: 'Resume', sub: 'Upload PDF', icon: '⬆' },
                                            { val: 'no', label: 'Topics', sub: 'Enter manually', icon: '✎' }
                                        ].map(({ val, label, sub, icon }) => (
                                            <button key={val} type="button" onClick={() => setUseResume(val)}
                                                className={`relative py-5 px-4 rounded-xl border transition-all duration-300 flex flex-col items-center gap-1 overflow-hidden group
                                                    ${useResume === val
                                                        ? 'border-emerald-500/50 bg-emerald-500/8 text-white'
                                                        : 'border-white/[0.07] bg-white/2 text-gray-500 hover:border-white/2 hover:bg-white/4 hover:text-gray-400'}`}>
                                                {useResume === val && (
                                                    <div className="absolute inset-0 bg-linear-to-br from-emerald-500/10 to-teal-500/5 pointer-events-none" />
                                                )}
                                                {useResume === val && (
                                                    <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-emerald-400/60 to-transparent" />
                                                )}
                                                <span className="text-2xl mb-1 relative z-10">{icon}</span>
                                                <span className="text-sm font-black tracking-widest uppercase relative z-10">{label}</span>
                                                <span className="text-[10px] tracking-wider opacity-60 relative z-10">{sub}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Resume Upload */}
                                {useResume === 'yes' && (
                                    <div className="animate-in fade-in slide-in-from-top-3 duration-400">
                                        <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-600 block mb-3">Upload Resume</label>
                                        <div className={`relative overflow-hidden border rounded-xl p-7 text-center transition-all duration-300 group cursor-pointer
                                            ${formData.file
                                                ? 'border-emerald-500/40 bg-emerald-500/5'
                                                : 'border-dashed border-white/10 hover:border-emerald-500/30 hover:bg-white/2'}`}>
                                            {formData.file && <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-emerald-400/50 to-transparent" />}
                                            <input required type="file" accept=".pdf" className="hidden" id="file-upload" onChange={handleFileChange} />
                                            <label htmlFor="file-upload" className="cursor-pointer block">
                                                <div className="w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center text-xl"
                                                    style={{ background: formData.file ? 'rgba(16,185,129,0.1)' : 'rgba(255,255,255,0.04)', border: `1px solid ${formData.file ? 'rgba(16,185,129,0.3)' : 'rgba(255,255,255,0.08)'}` }}>
                                                    {uploading ? '⟳' : formData.file ? '✓' : '↑'}
                                                </div>
                                                <p className="text-sm font-semibold text-gray-300 group-hover:text-emerald-300 transition-colors">
                                                    {uploading ? `Uploading — ${progress}%` : formData.file ? "File Loaded" : "Drop PDF or click to browse"}
                                                </p>
                                                <p className="text-[10px] text-gray-600 mt-1 font-mono tracking-wide">
                                                    {selectedFileName || "PDF · MAX 10MB"}
                                                </p>
                                            </label>
                                            {uploading && (
                                                <div className="absolute bottom-0 left-0 h-1 bg-linear-to-r from-emerald-500 to-teal-400 transition-all duration-300 rounded-full" style={{ width: `${progress}%` }} />
                                            )}
                                        </div>
                                    </div>
                                )}

                                {/* Topics Input */}
                                {useResume === 'no' && (
                                    <div className="animate-in fade-in slide-in-from-top-3 duration-400 space-y-3">
                                        <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-600">Target Subjects</label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                name="topics"
                                                required
                                                placeholder="React, Python, System Design..."
                                                value={formData.topics}
                                                onChange={handleInputChange}
                                                className="w-full rounded-xl px-5 py-4 text-white font-mono text-sm placeholder:text-gray-700 outline-none transition-all duration-300 border focus:border-emerald-500/40"
                                                style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.08)' }}
                                                onFocus={e => e.target.style.boxShadow = '0 0 0 3px rgba(16,185,129,0.1)'}
                                                onBlur={e => e.target.style.boxShadow = 'none'}
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* Config Selectors + Submit */}
                                {useResume !== null && (
                                    <div className="animate-in fade-in zoom-in-95 duration-500 space-y-6 pt-5 border-t border-white/6">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            {[
                                                {
                                                    label: "Question Count", name: "numQuestions", value: formData.numQuestions,
                                                    options: [{ v: 10, l: "10 Questions" }, { v: 20, l: "20 Questions" }, { v: 30, l: "30 Questions" }]
                                                },
                                                {
                                                    label: "Difficulty", name: "level", value: formData.level,
                                                    options: [{ v: "easy", l: "Novice" }, { v: "medium", l: "Veteran" }, { v: "hard", l: "Elite" }]
                                                }
                                            ].map(({ label, name, value, options }) => (
                                                <div key={name} className="space-y-2">
                                                    <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-600">{label}</label>
                                                    <div className="relative">
                                                        <select
                                                            name={name}
                                                            value={value}
                                                            onChange={handleInputChange}
                                                            className="w-full rounded-xl px-5 py-4 text-white text-sm appearance-none cursor-pointer outline-none border transition-all duration-200 focus:border-emerald-500/40"
                                                            style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.08)' }}>
                                                            {options.map(o => (
                                                                <option key={o.v} value={o.v} className="bg-[#0d1117]">{o.l}</option>
                                                            ))}
                                                        </select>
                                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-600 text-xs">▾</div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Submit Button */}
                                        <button
                                            type="submit"
                                            disabled={uploading}
                                            className={`w-full relative overflow-hidden rounded-xl py-5 font-black text-xs tracking-[0.3em] uppercase transition-all duration-300
                                                ${uploading
                                                    ? 'bg-white/5 border border-white/10 text-gray-600 cursor-not-allowed'
                                                    : 'text-white hover:scale-[1.01] active:scale-[0.99]'}`}
                                            style={!uploading ? {
                                                background: 'linear-gradient(135deg, #059669 0%, #0d9488 50%, #0891b2 100%)',
                                                boxShadow: '0 0 40px rgba(16,185,129,0.25), 0 4px 20px rgba(0,0,0,0.4)'
                                            } : {}}>
                                            {!uploading && (
                                                <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500"
                                                    style={{ background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.08) 50%, transparent 60%)' }} />
                                            )}
                                            <span className="relative z-10">
                                                {fetching ? 'Getting Resources...' : 'Initialize Interview →'}
                                            </span>
                                        </button>
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>

                    {/* Footer */}
                    <p className="text-center text-[10px] text-gray-700 font-mono mt-6 tracking-widest uppercase">
                        Encrypted Session · AI Proctored · Zero Tolerance
                    </p>
                </div>
            </div>
        </>
    );

};

export default InterviewConfiguration;