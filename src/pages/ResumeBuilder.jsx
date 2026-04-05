
import { useState, useEffect } from 'react';
import {
    Download, Plus, Trash2, Layout, FileText,
    Briefcase, GraduationCap, Code, RefreshCw,
    Eye, PenLine, Palette, ArrowBigLeft, ZoomIn, ZoomOut, Save,
    Wrench, FolderGit2
} from 'lucide-react';
import { toPng } from "html-to-image";
import jsPDF from "jspdf";
import { useNavigate } from "react-router-dom"
import { templates, ResumeTemplate } from "../services/ResumeBuilderData";
import ResumeService from '../services/ResumeService';

const InputGroup = ({ label, value, onChange, placeholder, type = "text", as = "input" }) => {
    const Tag = as;
    return (
        <div className="flex flex-col gap-1.5 w-full group">
            {label && (
                <label className="text-[11px] font-medium text-gray-400 uppercase tracking-wider pl-1 transition-colors group-focus-within:text-indigo-400">
                    {label}
                </label>
            )}
            <Tag
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className={`
                    w-full bg-white/3 border border-white/8 text-gray-100
                    px-4 py-3 rounded-xl text-sm transition-all duration-300
                    placeholder-gray-600 outline-none
                    focus:bg-white/5 focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10
                    hover:border-white/20 shadow-sm
                    ${as === 'textarea' ? 'min-h-25 resize-y leading-relaxed' : ''}
                `}
            />
        </div>
    );
};


const SectionHeader = ({ icon: Icon, label, onAdd }) => (
    <div className="flex items-center justify-between mb-5 mt-8 first:mt-0">
        <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-linear-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/20 shadow-inner">
                <Icon size={16} className="text-indigo-400" />
            </div>
            <h3 className="text-sm font-bold text-white tracking-wide">{label}</h3>
        </div>
        {onAdd && (
            <button
                onClick={onAdd}
                className="group flex items-center gap-1.5 text-xs font-medium text-indigo-300 hover:text-white bg-indigo-500/10 hover:bg-indigo-500/25 border border-indigo-500/20 px-3 py-1.5 rounded-full transition-all duration-300 backdrop-blur-sm"
            >
                <Plus size={14} className="group-hover:rotate-90 transition-transform duration-300" /> Add New
            </button>
        )}
    </div>
);

const SaveResume = async (props) => {
    if (!props.isChanged) {
        return
    }
    const res = await ResumeService.saveResumeData(props.resumeData);
    if (res.id) {
        localStorage.setItem('resumeid', res.id)
        props.setSaveStatus('Saved');
        setTimeout(() => {
        props.setSaveStatus('Save');
        }, 2000);
    }
};

const ResumeBuilder = () => {
    const [selectedTemplate, setSelectedTemplate] = useState(0);
    const [activeTab, setActiveTab] = useState('templates');
    const navigate = useNavigate();
    const [zoom, setZoom] = useState(0.80);
    const [isChanged, setIsChanged] = useState(false);
    const [saveStatus, setSaveStatus] = useState('Save');

    const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.1, 2)); // Max 200%
    const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.1, 0.3)); // Min 30%

    // Updated to match the new JSON format perfectly
    const initialData = {
        personalInfo: {
            fullName: 'Interview Mate',
            email: 'your@interviewmate.com',
            phone: '98349XXXXX',
            location: 'Kolkata, India',
            linkedIn: 'https://www.linkedin.com/in/interviewmate3000',
            portfolio: 'https://interviewmate.site'
        },
        summary: 'Experienced Java developer with strong microservices and cloud knowledge. Skilled in building scalable, high-performance backend systems.',
        experiences: [
            { company: 'ABC Tech Pvt Ltd', position: 'Java Developer', startDate: '2021-07', endDate: '2023-06', current: false, description: 'Developed microservices using Spring Boot and Kafka.' }
        ],
        projects: [
            { name: 'E-Wallet Microservices App', description: 'Built a wallet & payment platform with Kafka & Redis integration.', technologies: ['Java', 'Spring Boot', 'Kafka'], link: 'https://github.com/MrPal28/E-Wallet' }
        ],
        education: [
            { institution: 'ZXY University', degree: 'BCA', field: 'Computer Science', startDate: '2018-07', endDate: '2021-06', gpa: '8.5' }
        ],
        skills: [
            { category: 'Programming Languages', items: ['Java', 'Python', 'SQL', 'JavaScript'] }
        ]
    };

    function mapResume(apiData) {
    if (!apiData) return null;

    return {
        personalInfo: apiData.personalInfo || {},
        summary: apiData.summary || '',
        experiences: apiData.experience || [],   // 👈 API → UI mapping
        projects: apiData.projects || [],
        education: apiData.education || [],
        skills: apiData.skills || []
    };
}

    const [formData, setFormData] = useState(initialData);
    const [resumeData, setResumeData] = useState(initialData);
    const [reflecting, setReflecting] = useState(false);

    useEffect(() => {
    async function fetchResume() {
        try {
            const data = await ResumeService.getResume();

            if (data) {
                const mapped = mapResume(data);

                const finalData = {
                    ...initialData,
                    ...mapped,
                    personalInfo: {
                        ...initialData.personalInfo,
                        ...mapped.personalInfo
                    }
                };

                setFormData(finalData);
                setResumeData(finalData);
            }
        } catch (error) {
            console.error("Failed to fetch resume:", error.message);
        }
    }

    fetchResume();
}, []);

    const handleReflectChanges = () => {
        setReflecting(true);
        setResumeData({ ...formData });
        setTimeout(() => setReflecting(false), 800);
    };

    // Form Change Handlers for Nested Structure
    const handlePersonalInfoChange = (field, value) => {
        setFormData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, [field]: value } }));
        setIsChanged(true);
    };

    const handleInputChange = (field, value) => { setFormData(prev => ({ ...prev, [field]: value })); setIsChanged(true); };

    const handleExperienceChange = (i, field, value) => {
        const next = [...formData.experiences];
        next[i][field] = value;
        setFormData(prev => ({ ...prev, experiences: next }));
        setIsChanged(true);
    };

    const handleProjectChange = (i, field, value) => {
        const next = [...formData.projects];
        next[i][field] = value;
        setFormData(prev => ({ ...prev, projects: next }));
        setIsChanged(true);
    };

    const handleProjectTechChange = (i, value) => {
        const next = [...formData.projects];
        next[i].technologies = value.split(',').map(s => s.trim());
        setFormData(prev => ({ ...prev, projects: next }));
        setIsChanged(true);
    };

    const handleEducationChange = (i, field, value) => {
        const next = [...formData.education];
        next[i][field] = value;
        setFormData(prev => ({ ...prev, education: next }));
        setIsChanged(true);
    };

    const handleSkillCategoryChange = (i, value) => {
        const next = [...formData.skills];
        next[i].category = value;
        setFormData(prev => ({ ...prev, skills: next }));
        setIsChanged(true);
    };

    const handleSkillItemsChange = (i, value) => {
        const next = [...formData.skills];
        next[i].items = value.split(',').map(s => s.trim());
        setFormData(prev => ({ ...prev, skills: next }));
        setIsChanged(true);
    };

    // Array Item Add/Remove Handlers
    const addExperience = () => { setFormData(prev => ({ ...prev, experiences: [...prev.experiences, { company: '', position: '', startDate: '', endDate: '', current: false, description: '' }] })); setIsChanged(true); }
    const removeExperience = (i) => { setFormData(prev => ({ ...prev, experiences: prev.experiences.filter((_, idx) => idx !== i) })); setIsChanged(true); }

    const addProject = () => { setFormData(prev => ({ ...prev, projects: [...prev.projects, { name: '', description: '', technologies: [], link: '' }] })); setIsChanged(true); }
    const removeProject = (i) => { setFormData(prev => ({ ...prev, projects: prev.projects.filter((_, idx) => idx !== i) })); setIsChanged(true); }

    const addEducation = () => { setFormData(prev => ({ ...prev, education: [...prev.education, { institution: '', degree: '', field: '', startDate: '', endDate: '', gpa: '' }] })); setIsChanged(true); }
    const removeEducation = (i) => { setFormData(prev => ({ ...prev, education: prev.education.filter((_, idx) => idx !== i) })); setIsChanged(true); }

    const addSkillGroup = () => { setFormData(prev => ({ ...prev, skills: [...prev.skills, { category: '', items: [] }] })); setIsChanged(true); }
    const removeSkillGroup = (i) => { setFormData(prev => ({ ...prev, skills: prev.skills.filter((_, idx) => idx !== i) })); setIsChanged(true); }

    const downloadPDF = async () => {
        const element = document.getElementById("resume-preview");
        if (!element) return;
        const dataUrl = await toPng(element, { pixelRatio: 3, backgroundColor: "#ffffff" });
        const pdf = new jsPDF("p", "mm", "a4");
        const pW = 210, pH = 297;
        const img = new Image();
        img.src = dataUrl;
        img.onload = () => {
            const iH = (img.height * pW) / img.width;
            if (iH <= pH) { pdf.addImage(dataUrl, "PNG", 0, 0, pW, iH); pdf.save("resume.pdf"); return; }
            let left = iH, pos = 0;
            pdf.addImage(dataUrl, "PNG", 0, pos, pW, iH); left -= pH;
            while (left > 0) { pos -= pH; pdf.addPage(); pdf.addImage(dataUrl, "PNG", 0, pos, pW, iH); left -= pH; }
            pdf.save("resume.pdf");
        };
    };

    const templateColor = templates[selectedTemplate]?.color || 'from-gray-500 to-gray-600';

    const tabs = [
        { id: 'templates', label: 'Style', icon: Palette },
        { id: 'editor', label: 'Edit', icon: PenLine },
        { id: 'preview', label: 'Preview', icon: Eye },
    ];

    return (
        <div>
            <div className="relative z-10 flex flex-col h-screen max-w-400 mx-auto">
                <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 ">
                    <div className="absolute top-[-20%] left-[-10%] w-150 h-150 bg-indigo-800/20 rounded-full blur-[160px]" />
                    <div className="absolute bottom-[-10%] right-[-5%] w-125 h-125 bg-cyan-800/15 rounded-full blur-[140px]" />
                    <div className="absolute top-1/4 right-[20%] w-100 h-100 bg-purple-800/10 rounded-full blur-[150px]" />
                    <div className="absolute inset-0 bg-[url('/assets/textures/noise.png')] opacity-[0.015] mix-blend-overlay" />
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 shrink-0 gap-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-linear-to-b from-indigo-500 to-indigo-600 rounded-xl shadow-lg shadow-indigo-500/25 border border-indigo-400/30">
                            <FileText className="text-white w-5 h-5" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-white tracking-tight">Resume Builder</h1>
                            <p className="text-shadow-sm font-medium text-indigo-300/80 uppercase tracking-widest mt-0.5">A4 · PDF Export Ready</p>
                        </div>
                    </div>

                    {/* Central Tab Segmented Control */}
                    <div className="flex bg-white/4 backdrop-blur-md border border-white/8 rounded-2xl shadow-2xl">
                        <button onClick={() => (navigate('/command-center'))} className="flex items-center gap-1 pl-4 pr-4 rounded-xl text-xs font-semiboldbg-white/10 text-white shadow-sm border hover:bg-white/8 border-white/5 transition-all duration-300">
                            <ArrowBigLeft size={14} className="text-indigo-400" />
                            Back
                        </button>
                        {tabs.map(({ id, label, icon: Icon }) => (
                            <button
                                key={id}
                                onClick={() => setActiveTab(id)}
                                className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${activeTab === id
                                    ? 'bg-white/10 text-white shadow-sm border border-white/5'
                                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/2'
                                    }`}
                            >
                                <Icon size={14} className={activeTab === id ? 'text-indigo-400' : ''} />
                                {label}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={downloadPDF}
                            className="flex items-center gap-2 bg-blue-500/90 hover:bg-blue-700 text-gray-100 px-5 py-2.5 rounded-xl font-bold text-xs transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] shadow-lg"
                        >
                            <Download size={16} /> Export
                        </button>
                        <button
                            onClick={() => SaveResume({ resumeData, isChanged, setSaveStatus })}
                            className="flex items-center gap-2 bg-green-300/90 hover:bg-green-500 text-gray-900 px-5 py-2.5 rounded-xl font-bold text-xs transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] shadow-lg"
                        >
                            <Save size={16} /> {saveStatus}
                        </button>
                    </div>
                </div>

                {/* ── Main Workspace Panels ── */}
                <div className="flex-1 min-h-0 pl-2 overflow-hidden flex flex-col">

                    {/* STYLE PANEL */}
                    {activeTab === 'templates' && (
                        <div className="flex-1 bg-white/2 border border-white/5 rounded-3xl overflow-hidden flex flex-col backdrop-blur-sm shadow-2xl">
                            <div className="px-6 py-4 border-b border-white/5 shrink-0 bg-white/2">
                                <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Select Architecture</span>
                            </div>
                            <div className="flex-1 overflow-y-auto p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-5 custom-scrollbar">
                                {templates.map((t, i) => (
                                    <button
                                        key={i}
                                        onClick={() => { setSelectedTemplate(i); setActiveTab('editor'); }}
                                        className={`group flex flex-col items-start gap-4 p-4 rounded-2xl text-left transition-all duration-300 border ${selectedTemplate === i
                                            ? 'bg-white/8 border-indigo-500/50 shadow-[0_0_30px_rgba(99,102,241,0.15)] scale-[1.02]'
                                            : 'bg-white/2 border-white/5 hover:bg-white/4 hover:border-white/20'
                                            }`}
                                    >
                                        <div className={`w-full aspect-3/4 rounded-xl bg-linear-to-br ${t.color} opacity-80 group-hover:opacity-100 transition-opacity shadow-inner`} />
                                        <div className="flex items-center gap-2.5 w-full px-1">
                                            <div className={`w-2.5 h-2.5 rounded-full bg-linear-to-r ${t.color} shrink-0 shadow-sm`} />
                                            <span className={`text-sm font-semibold truncate ${selectedTemplate === i ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                                                {t.name}
                                            </span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* EDITOR PANEL */}
                    {activeTab === 'editor' && (
                        <div className="flex-1 bg-white/2 border border-white/5 rounded-3xl overflow-hidden flex flex-col backdrop-blur-sm shadow-2xl max-w-4xl mx-auto w-full">
                            <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between shrink-0 bg-white/2">
                                <div className="flex items-center gap-3">
                                    <div className="relative flex h-2.5 w-2.5">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                                    </div>
                                    <span className="text-sm font-semibold text-white tracking-wide">Live Editor</span>
                                </div>
                                <button
                                    onClick={() => { handleReflectChanges(); setActiveTab('preview'); }}
                                    className={`flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all duration-300 shadow-lg shadow-indigo-500/20 ${reflecting ? 'scale-95 opacity-80' : 'hover:scale-105'}`}
                                >
                                    <Eye size={14} className={reflecting ? 'animate-pulse' : ''} />
                                    Save & Preview
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-10 custom-scrollbar">
                                {/* Personal Details */}
                                <section>
                                    <SectionHeader icon={FileText} label="Personal Details" />
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                                        <InputGroup label="Full Name" placeholder="e.g. Jane Doe" value={formData.personalInfo.fullName} onChange={e => handlePersonalInfoChange('fullName', e.target.value)} />
                                        <InputGroup label="Location" placeholder="e.g. San Francisco, CA" value={formData.personalInfo.location} onChange={e => handlePersonalInfoChange('location', e.target.value)} />
                                        <InputGroup label="Email" placeholder="jane@example.com" type="email" value={formData.personalInfo.email} onChange={e => handlePersonalInfoChange('email', e.target.value)} />
                                        <InputGroup label="Phone" placeholder="+1 (555) 000-0000" value={formData.personalInfo.phone} onChange={e => handlePersonalInfoChange('phone', e.target.value)} />
                                        <InputGroup label="LinkedIn URL" placeholder="linkedin.com/in/jane" value={formData.personalInfo.linkedIn} onChange={e => handlePersonalInfoChange('linkedIn', e.target.value)} />
                                        <InputGroup label="Portfolio URL" placeholder="janedoe.com" value={formData.personalInfo.portfolio} onChange={e => handlePersonalInfoChange('portfolio', e.target.value)} />
                                    </div>
                                    <InputGroup label="Professional Summary" as="textarea" placeholder="Briefly describe your expertise and career goals..." value={formData.summary} onChange={e => handleInputChange('summary', e.target.value)} />
                                </section>

                                <hr className="border-white/5" />

                                {/* Experience */}
                                <section>
                                    <SectionHeader icon={Briefcase} label="Work Experience" onAdd={addExperience} />
                                    <div className="space-y-4">
                                        {formData.experiences.map((exp, i) => (
                                            <div key={i} className="relative bg-white/2 border border-white/5 hover:border-white/2 p-5 rounded-2xl space-y-4 group/card transition-all duration-300">
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    <InputGroup label="Position" placeholder="e.g. Senior Frontend Engineer" value={exp.position} onChange={e => handleExperienceChange(i, 'position', e.target.value)} />
                                                    <InputGroup label="Company" placeholder="e.g. Acme Corp" value={exp.company} onChange={e => handleExperienceChange(i, 'company', e.target.value)} />
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    <InputGroup label="Start Date" placeholder="e.g. 2021-07" type="month" value={exp.startDate} onChange={e => handleExperienceChange(i, 'startDate', e.target.value)} />
                                                    <InputGroup label="End Date" placeholder="e.g. 2023-06 (Leave blank if present)" type="month" value={exp.endDate} onChange={e => handleExperienceChange(i, 'endDate', e.target.value)} />
                                                </div>

                                                <InputGroup label="Description" as="textarea" placeholder="Highlight your key responsibilities and achievements..." value={exp.description} onChange={e => handleExperienceChange(i, 'description', e.target.value)} />

                                                <button
                                                    onClick={() => removeExperience(i)}
                                                    className="absolute -top-3 -right-3 w-8 h-8 bg-neutral-800 border border-neutral-700 hover:bg-red-500 hover:border-red-400 text-gray-400 hover:text-white rounded-full flex items-center justify-center opacity-0 scale-90 group-hover/card:opacity-100 group-hover/card:scale-100 transition-all duration-300 shadow-xl"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                <hr className="border-white/5" />

                                {/* Projects */}
                                <section>
                                    <SectionHeader icon={FolderGit2} label="Projects" onAdd={addProject} />
                                    <div className="space-y-4">
                                        {formData.projects.map((proj, i) => (
                                            <div key={i} className="relative bg-white/2 border border-white/5 hover:border-white/2 p-5 rounded-2xl space-y-4 group/card transition-all duration-300">
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    <InputGroup label="Project Name" placeholder="e.g. E-Commerce Platform" value={proj.name} onChange={e => handleProjectChange(i, 'name', e.target.value)} />
                                                    <InputGroup label="Project Link" placeholder="e.g. github.com/username/project" value={proj.link} onChange={e => handleProjectChange(i, 'link', e.target.value)} />
                                                </div>
                                                <InputGroup label="Technologies (Comma separated)" placeholder="React, Node.js, MongoDB" value={proj.technologies?.join(', ')} onChange={e => handleProjectTechChange(i, e.target.value)} />
                                                <InputGroup label="Description" as="textarea" placeholder="What did you build and what problems did it solve?" value={proj.description} onChange={e => handleProjectChange(i, 'description', e.target.value)} />

                                                <button
                                                    onClick={() => removeProject(i)}
                                                    className="absolute -top-3 -right-3 w-8 h-8 bg-neutral-800 border border-neutral-700 hover:bg-red-500 hover:border-red-400 text-gray-400 hover:text-white rounded-full flex items-center justify-center opacity-0 scale-90 group-hover/card:opacity-100 group-hover/card:scale-100 transition-all duration-300 shadow-xl"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                <hr className="border-white/5" />

                                {/* Education */}
                                <section>
                                    <SectionHeader icon={GraduationCap} label="Education" onAdd={addEducation} />
                                    <div className="space-y-4">
                                        {formData.education.map((edu, i) => (
                                            <div key={i} className="relative bg-white/2 border border-white/5 hover:border-white/2 p-5 rounded-2xl space-y-4 group/card transition-all duration-300">
                                                <InputGroup label="Institution / University" placeholder="e.g. Stanford University" value={edu.institution} onChange={e => handleEducationChange(i, 'institution', e.target.value)} />
                                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                                    <InputGroup label="Degree" placeholder="e.g. B.S." value={edu.degree} onChange={e => handleEducationChange(i, 'degree', e.target.value)} />
                                                    <InputGroup label="Field of Study" placeholder="e.g. Computer Science" value={edu.field} onChange={e => handleEducationChange(i, 'field', e.target.value)} />
                                                    <InputGroup label="GPA / Score" placeholder="e.g. 3.8/4.0" value={edu.gpa} onChange={e => handleEducationChange(i, 'gpa', e.target.value)} />
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    <InputGroup label="Start Date" placeholder="2018-07" type="month" value={edu.startDate} onChange={e => handleEducationChange(i, 'startDate', e.target.value)} />
                                                    <InputGroup label="End Date" placeholder="2022-05" type="month" value={edu.endDate} onChange={e => handleEducationChange(i, 'endDate', e.target.value)} />
                                                </div>

                                                <button
                                                    onClick={() => removeEducation(i)}
                                                    className="absolute -top-3 -right-3 w-8 h-8 bg-neutral-800 border border-neutral-700 hover:bg-red-500 hover:border-red-400 text-gray-400 hover:text-white rounded-full flex items-center justify-center opacity-0 scale-90 group-hover/card:opacity-100 group-hover/card:scale-100 transition-all duration-300 shadow-xl"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                <hr className="border-white/5" />

                                {/* Skills */}
                                <section>
                                    <SectionHeader icon={Wrench} label="Skills & Technologies" onAdd={addSkillGroup} />
                                    <div className="space-y-4">
                                        {formData.skills.map((skillGroup, i) => (
                                            <div key={i} className="relative bg-white/2 border border-white/5 hover:border-white/2 p-5 rounded-2xl space-y-4 group/card transition-all duration-300">
                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                    <div className="md:col-span-1">
                                                        <InputGroup label="Category" placeholder="e.g. Frameworks" value={skillGroup.category} onChange={e => handleSkillCategoryChange(i, e.target.value)} />
                                                    </div>
                                                    <div className="md:col-span-2">
                                                        <InputGroup label="Skills (Comma separated)" placeholder="React, Angular, Vue" value={skillGroup.items?.join(', ')} onChange={e => handleSkillItemsChange(i, e.target.value)} />
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => removeSkillGroup(i)}
                                                    className="absolute -top-3 -right-3 w-8 h-8 bg-neutral-800 border border-neutral-700 hover:bg-red-500 hover:border-red-400 text-gray-400 hover:text-white rounded-full flex items-center justify-center opacity-0 scale-90 group-hover/card:opacity-100 group-hover/card:scale-100 transition-all duration-300 shadow-xl"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </div>
                        </div>
                    )}

                    {/* PREVIEW PANEL */}
                    {activeTab === 'preview' && (
                        <div className="flex-1 rounded-3xl md:overflow-hidden pt-12 overflow-auto flex flex-col backdrop-blur-md shadow-2xl relative">
                            {/* Preview top bar — relative on small, absolute on md+ */}
                            <div className="relative md:absolute top-0 left-0 right-0 z-30  border-b border-white/5 shrink-0">
                                <div className="flex items-center justify-evenly">
                                    <div className="flex items-center gap-3">
                                        <div className="h-3.5 w-px bg-white/10" />
                                        <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.2em]">Live Render Engine</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        {/* Zoom Controls - keep compact on mobile */}
                                        <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl px-2 py-1 text-xs">
                                            <button
                                                onClick={handleZoomOut}
                                                className="p-1 text-gray-400 hover:text-white transition-colors hover:bg-white/10 rounded-lg disabled:opacity-30"
                                                disabled={zoom <= 0.3}
                                                aria-label="zoom out"
                                            >
                                                <ZoomOut size={16} />
                                            </button>

                                            <span className="font-mono text-gray-300 w-12 text-center select-none">
                                                {Math.round(zoom * 100)}%
                                            </span>

                                            <button
                                                onClick={handleZoomIn}
                                                className="p-1 text-gray-400 hover:text-white transition-colors hover:bg-white/10 rounded-lg disabled:opacity-30"
                                                disabled={zoom >= 2}
                                                aria-label="zoom in"
                                            >
                                                <ZoomIn size={16} />
                                            </button>
                                        </div>

                                        {/* Sync Button — visible on all sizes */}
                                        <button
                                            onClick={handleReflectChanges}
                                            className={`flex items-center gap-2 text-xs font-semibold text-gray-300 hover:text-white bg-white/5 hover:bg-white/2 border border-white/8 px-3 py-2 rounded-xl transition-all duration-300 ${reflecting ? 'opacity-50 scale-95' : 'hover:scale-105 shadow-sm'}`}
                                            style={{ whiteSpace: 'nowrap' }}
                                        >
                                            <RefreshCw size={14} className={reflecting ? 'animate-spin' : ''} />
                                            <span className="hidden sm:inline">Sync Data</span>
                                            {/* show icon-only on very small screens */}
                                            <span className="sm:hidden sr-only">Sync</span>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Canvas Background */}
                            <div
                                className="flex-1 custom-scrollbar overflow-auto pt-8 pb-12"
                                style={{
                                    backgroundImage: 'radial-gradient(circle at center, rgba(255,255,255,0.05) 1.5px, transparent 1.5px)',
                                    backgroundSize: '24px 24px',
                                }}
                            >
                                {(() => {
                                    const safeZoom = Math.max(0.3, Math.min(zoom, 2));

                                    const boundingBoxStyle = {
                                        width: `calc(210mm * ${safeZoom})`,
                                        minHeight: `calc(297mm * ${safeZoom})`,
                                        margin: '0 auto', // Centers perfectly on desktop, starts at left on mobile
                                        position: 'relative',
                                        transition: 'width 0.2s ease-out, min-height 0.2s ease-out',
                                    };

                                    const scaleWrapperStyle = {
                                        width: '210mm',
                                        transformOrigin: 'top left',
                                        transform: `scale(${safeZoom})`,
                                        transition: 'transform 0.2s ease-out',
                                    };

                                    return (
                                        <div style={boundingBoxStyle}>
                                            <div style={scaleWrapperStyle}>
                                                <div
                                                    id="resume-preview"
                                                    className="bg-white text-slate-900 relative overflow-hidden transition-all duration-500"
                                                    style={{
                                                        width: '210mm',
                                                        minHeight: '297mm',
                                                        padding: '8.5mm',
                                                        boxSizing: 'border-box',
                                                        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.1)',
                                                    }}
                                                >
                                                    {ResumeTemplate[selectedTemplate]
                                                        ? ResumeTemplate[selectedTemplate]({ data: resumeData, color: templateColor })
                                                        : (
                                                            <div className="h-full min-h-[297mm] flex flex-col items-center justify-center gap-5 text-gray-400 bg-gray-50/50">
                                                                <div className="p-6 bg-gray-100 rounded-full">
                                                                    <Layout className="w-12 h-12 text-gray-300" />
                                                                </div>
                                                                <p className="text-lg font-medium tracking-tight">Select an architecture to begin</p>
                                                            </div>
                                                        )
                                                    }
                                                    <div className="absolute inset-0 pointer-events-none opacity-[0.02] mix-blend-multiply bg-[url('/assets/textures/backgroundOfThePdf.png')]" />
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })()}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ResumeBuilder;