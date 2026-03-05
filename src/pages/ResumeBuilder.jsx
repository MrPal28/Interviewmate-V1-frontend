
import { useState } from 'react';
import { Download, Plus, Trash2, Layout, FileText, Briefcase, GraduationCap, Code, RefreshCw } from 'lucide-react';
import { toPng } from "html-to-image";
import jsPDF from "jspdf";
import Navbar from "../layout/NavBar";
import { templates, ResumeTemplate } from "../services/ResumeBuilderData";

const InputGroup = ({ label, value, onChange, placeholder, type = "text", as = "input" }) => {
    const Component = as;
    return (
        <div>
            <label className="text-xs font-medium text-gray-400 mb-1 block">{label || placeholder}</label>
            <Component
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className={`w-full bg-gray-900/50 border border-gray-700 text-white p-3 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all placeholder-gray-600 hover:border-gray-600 ${as === 'textarea' ? 'h-20 resize-none' : ''}`}
            />
        </div>
    );
};

const ResumeBuilder = () => {
    const [selectedTemplate, setSelectedTemplate] = useState(0);

    const initialData = {
        fullName: 'Srijan Ray',
        email: 'ray@example.com',
        phone: '+91 70442850XX',
        location: 'New York, NY',
        summary: 'Experienced professional with strong technical skills and proven track record.',
        experience: [{ company: 'Tech Corp', position: 'Senior Developer', duration: '2020-2024', description: 'Led team of 5 developers' }],
        education: [{ school: 'State University', degree: 'B.S. Computer Science', year: '2020' }],
        skills: ['React', 'JavaScript', 'Node.js', 'CSS', 'HTML']
    };

    const [formData, setFormData] = useState(initialData);
    const [resumeData, setResumeData] = useState(initialData);

    const handleReflectChanges = () => {
        setResumeData({ ...formData });
    };

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleExperienceChange = (index, field, value) => {
        const newExp = [...formData.experience];
        newExp[index][field] = value;
        setFormData(prev => ({ ...prev, experience: newExp }));
    };

    const handleEducationChange = (index, field, value) => {
        const newEdu = [...formData.education];
        newEdu[index][field] = value;
        setFormData(prev => ({ ...prev, education: newEdu }));
    };

    const addExperience = () => {
        setFormData(prev => ({
            ...prev,
            experience: [...prev.experience, { company: '', position: '', duration: '', description: '' }]
        }));
    };

    const removeExperience = (index) => {
        setFormData(prev => ({
            ...prev,
            experience: prev.experience.filter((_, i) => i !== index)
        }));
    };

    const addEducation = () => {
        setFormData(prev => ({
            ...prev,
            education: [...prev.education, { school: '', degree: '', year: '' }]
        }));
    };

    const removeEducation = (index) => {
        setFormData(prev => ({
            ...prev,
            education: prev.education.filter((_, i) => i !== index)
        }));
    };

    const addSkill = () => {
        setFormData(prev => ({
            ...prev,
            skills: [...prev.skills, '']
        }));
    };

    const removeSkill = (index) => {
        setFormData(prev => ({
            ...prev,
            skills: prev.skills.filter((_, i) => i !== index)
        }));
    };

    const handleSkillChange = (index, value) => {
        const newSkills = [...formData.skills];
        newSkills[index] = value;
        setFormData(prev => ({ ...prev, skills: newSkills }));
    };

    const downloadPDF = async () => {
        const element = document.getElementById("resume-preview");
        if (!element) return;

        const dataUrl = await toPng(element, {
            pixelRatio: 3,
            backgroundColor: "#ffffff",
        });

        const pdf = new jsPDF("p", "mm", "a4");
        const pageWidth = 210;
        const pageHeight = 297;
        const img = new Image();
        img.src = dataUrl;

        img.onload = () => {
            const imgWidth = pageWidth;
            const imgHeight = (img.height * imgWidth) / img.width;

            if (imgHeight <= pageHeight) {
                pdf.addImage(dataUrl, "PNG", 0, 0, imgWidth, imgHeight);
                pdf.save("resume.pdf");
                return;
            }

            let heightLeft = imgHeight;
            let position = 0;

            pdf.addImage(dataUrl, "PNG", 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;

            while (heightLeft > 0) {
                position -= pageHeight;
                pdf.addPage();
                pdf.addImage(dataUrl, "PNG", 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }

            pdf.save("resume.pdf");
        };
    };

    const templateColor = templates[selectedTemplate].color;

    return (
        <>
            <Navbar MainButtonText="Back" MainButtonRoute="/command-center" />
            {/* Main Wrapper: Scrollable on mobile (h-auto), Fixed on desktop (lg:h-screen) */}
            <div className="min-h-screen lg:h-screen bg-linear-to-br pt-28 bg-neutral-900 p-4 lg:overflow-hidden flex flex-col">
                {/* Background Blobs (Fixed Position to stay during scroll) */}
                <div className="fixed inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-100 h-100 bg-indigo-600/50 rounded-full blur-[100px]" />
                    <div className="absolute bottom-[10%] right-[10%] w-100 h-100 bg-cyan-600/50 rounded-full blur-[100px]" />
                    <div className="absolute top-1/4 right-[12%] w-100 h-100 bg-indigo-500/50 rounded-full blur-[130px]" />
                </div>
                <div className="max-w-400 w-full mx-auto flex flex-col h-full relative z-10">
                    {/* Header */}
                    <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 shrink-0 gap-4 sm:gap-0">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-indigo-600 rounded-lg">
                                <FileText className="text-white w-6 h-6" />
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-bold text-white">Resume Builder</h1>
                        </div>
                        <button
                            onClick={downloadPDF}
                            className="w-full sm:w-auto bg-white text-gray-900 px-6 py-2.5 rounded-full font-bold flex justify-center items-center gap-2 hover:scale-105 transition-all shadow-lg"
                        >
                            <Download size={18} />
                            <span>Export PDF</span>
                        </button>
                    </header>

                    {/* Main Grid Layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0">

                        {/* COLUMN 1: Templates */}
                        <div className="col-span-1 lg:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden flex flex-col h-auto lg:h-full max-h-38 lg:max-h-none">
                            <div className="flex items-center gap-2 mb-0 lg:mb-4 text-indigo-300 p-4 pb-2 lg:pb-0 shrink-0">
                                <Layout size={18} />
                                <span className="font-semibold text-sm">Templates</span>
                            </div>

                            <div className="flex lg:flex-col overflow-x-auto lg:overflow-y-auto lg:overflow-x-hidden no-scrollbar p-4 pt-0 lg:pt-4 gap-3">
                                {templates.map((template, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedTemplate(index)}
                                        className={`shrink-0 lg:shrink lg:w-full rounded-xl transition-all border p-3 flex items-center gap-3 ${selectedTemplate === index
                                            ? 'bg-white/10 border-white shadow-lg'
                                            : 'bg-transparent border-white/10 hover:border-white/30'
                                            }`}
                                    >
                                        <div className={`w-3 h-3 rounded-full bg-linear-to-r ${template.color}`} />
                                        <span className={`text-sm font-medium whitespace-nowrap ${selectedTemplate === index ? 'text-white' : 'text-gray-400'}`}>
                                            {template.name}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* COLUMN 2: Editor */}
                        <div className="col-span-1 lg:col-span-5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden flex flex-col h-125 lg:h-full">
                            <div className="p-4 border-b border-white/5 bg-white/5 shrink-0 flex items-center justify-between">
                                <h2 className="font-semibold text-white flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                    Editor
                                </h2>
                                <button
                                    onClick={handleReflectChanges}
                                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-all"
                                >
                                    <RefreshCw size={14} />
                                    <span className="hidden sm:inline">Reflect Changes</span>
                                    <span className="sm:hidden">Reflect</span>
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 space-y-6">
                                {/* Personal Info */}
                                <section className="space-y-4">
                                    <h3 className="text-sm font-bold text-gray-400 uppercase flex items-center gap-2">
                                        <FileText size={14} /> Personal Details
                                    </h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <InputGroup placeholder="Full Name" value={formData.fullName} onChange={(e) => handleInputChange('fullName', e.target.value)} />
                                        <InputGroup placeholder="Location" value={formData.location} onChange={(e) => handleInputChange('location', e.target.value)} />
                                        <InputGroup placeholder="Email" value={formData.email} type="email" onChange={(e) => handleInputChange('email', e.target.value)} />
                                        <InputGroup placeholder="Phone" value={formData.phone} onChange={(e) => handleInputChange('phone', e.target.value)} />
                                    </div>
                                    <InputGroup as="textarea" placeholder="Professional Summary" value={formData.summary} onChange={(e) => handleInputChange('summary', e.target.value)} />
                                </section>

                                {/* Experience */}
                                <section>
                                    <div className="flex justify-between items-center mb-3">
                                        <h3 className="text-sm font-bold text-gray-400 uppercase flex items-center gap-2">
                                            <Briefcase size={14} /> Experience
                                        </h3>
                                        <button onClick={addExperience} className="p-1.5 bg-indigo-500/20 text-indigo-300 rounded hover:bg-indigo-500 hover:text-white transition">
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                    <div className="space-y-3">
                                        {formData.experience.map((exp, idx) => (
                                            <div key={idx} className="bg-gray-800/40 border border-white/5 p-4 rounded-xl space-y-3 relative group">
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                    <InputGroup placeholder="Position" value={exp.position} onChange={(e) => handleExperienceChange(idx, 'position', e.target.value)} />
                                                    <InputGroup placeholder="Company" value={exp.company} onChange={(e) => handleExperienceChange(idx, 'company', e.target.value)} />
                                                </div>
                                                <InputGroup placeholder="Duration" value={exp.duration} onChange={(e) => handleExperienceChange(idx, 'duration', e.target.value)} />
                                                <InputGroup as="textarea" placeholder="Description" value={exp.description} onChange={(e) => handleExperienceChange(idx, 'description', e.target.value)} />
                                                <button onClick={() => removeExperience(idx)} className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition shadow-lg">
                                                    <Trash2 size={12} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                {/* Education */}
                                <section>
                                    <div className="flex justify-between items-center mb-3">
                                        <h3 className="text-sm font-bold text-gray-400 uppercase flex items-center gap-2">
                                            <GraduationCap size={14} /> Education
                                        </h3>
                                        <button onClick={addEducation} className="p-1.5 bg-indigo-500/20 text-indigo-300 rounded hover:bg-indigo-500 hover:text-white transition">
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                    <div className="space-y-3">
                                        {formData.education.map((edu, idx) => (
                                            <div key={idx} className="bg-gray-800/40 border border-white/5 p-4 rounded-xl space-y-3 relative group">
                                                <InputGroup placeholder="Degree" value={edu.degree} onChange={(e) => handleEducationChange(idx, 'degree', e.target.value)} />
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                    <InputGroup placeholder="School" value={edu.school} onChange={(e) => handleEducationChange(idx, 'school', e.target.value)} />
                                                    <InputGroup placeholder="Year" value={edu.year} onChange={(e) => handleEducationChange(idx, 'year', e.target.value)} />
                                                </div>
                                                <button onClick={() => removeEducation(idx)} className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition shadow-lg">
                                                    <Trash2 size={12} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                {/* Skills */}
                                <section>
                                    <div className="flex justify-between items-center mb-3">
                                        <h3 className="text-sm font-bold text-gray-400 uppercase flex items-center gap-2">
                                            <Code size={14} /> Skills
                                        </h3>
                                        <button onClick={addSkill} className="p-1.5 bg-indigo-500/20 text-indigo-300 rounded hover:bg-indigo-500 hover:text-white transition">
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {formData.skills.map((skill, idx) => (
                                            <div key={idx} className="flex items-center gap-1 bg-gray-800/80 border border-indigo-500/30 pl-3 pr-1 py-1 rounded-full">
                                                <input
                                                    type="text"
                                                    value={skill}
                                                    onChange={(e) => handleSkillChange(idx, e.target.value)}
                                                    className="bg-transparent text-sm text-white outline-none w-20 sm:w-24"
                                                />
                                                <button onClick={() => removeSkill(idx)} className="text-gray-500 hover:text-red-400 p-1">
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </div>
                        </div>

                        {/* COLUMN 3: Preview Container */}
                        <div className="col-span-1 lg:col-span-5 bg-black/20 backdrop-blur-3xl rounded-3xl flex flex-col border border-white/10 shadow-[0_22px_70px_4px_rgba(0,0,0,0.56)] overflow-hidden h-[60vh] lg:h-auto lg:max-h-[calc(100vh-120px)] relative transition-all duration-300">
                            
                            {/* Header Bar */}
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-4 sm:px-6 py-4 bg-white/3 border-b border-white/5 backdrop-blur-md gap-4 sm:gap-0 z-20 relative">
                                <div className="flex items-center gap-4 sm:gap-6">
                                    <div className="flex gap-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/40" />
                                        <div className="w-3 h-3 rounded-full bg-amber-500/20 border border-amber-500/40" />
                                        <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/40" />
                                    </div>
                                    <div className="h-4 w-px bg-white/10 hidden sm:block" />
                                    <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.2em] truncate">Live Render Engine</span>
                                </div>
                            </div>

                            {/* Scrollable Workspace */}
                            <div className="flex-1 w-full h-full overflow-auto custom-scrollbar bg-[radial-gradient(#2e2e33_1px,transparent_1px)] background-size-[20px_20px] flex justify-start md:justify-center items-start p-4 sm:p-8 lg:p-12">
                                
                                {/* Document Wrapper */}
                                <div className="relative min-w-fit transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] origin-top hover:scale-[1.01] scale-[0.5] sm:scale-[0.6] md:scale-[0.7] xl:scale-[0.85] mb-[-50%] sm:mb-[-30%] lg:mb-0"> 
                                    {/* The Actual Paper Surface */}
                                    <div
                                        id="resume-preview"
                                        className="bg-white text-slate-900 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5),0_30px_60px_-30px_rgba(0,0,0,0.6)] rounded-sm overflow-hidden"
                                        style={{
                                            width: "210mm",
                                            minHeight: "297mm",
                                            padding: "18mm", 
                                            boxSizing: "border-box",
                                            position: "relative"
                                        }}
                                    >
                                        {ResumeTemplate[selectedTemplate] ? (
                                            ResumeTemplate[selectedTemplate]({
                                                data: resumeData,
                                                color: templateColor,
                                            })
                                        ) : (
                                            <div className="h-[297mm] flex flex-col items-center justify-center gap-4 text-gray-300">
                                                <Layout className="w-12 h-12 opacity-20" />
                                                <p className="italic text-sm font-light">Select a canvas architecture...</p>
                                            </div>
                                        )}
                                        <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]" />
                                    </div>

                                    {/* Document Edge Highlight */}
                                    <div className="absolute inset-0 pointer-events-none rounded-sm border border-black/5 ring-1 ring-white/10" />
                                </div>
                            </div>

                            {/* Footer Status Bar */}
                            <div className="px-6 py-2 bg-black/40 border-t border-white/5 flex justify-between items-center shrink-0 z-20 relative backdrop-blur-sm">
                                <div className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                                    <span className="text-[9px] text-gray-400 font-medium uppercase tracking-wider hidden sm:inline">Synchronized</span>
                                </div>
                                <span className="text-[9px] text-gray-500">v2.4.0-Stable</span>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
};

export default ResumeBuilder;