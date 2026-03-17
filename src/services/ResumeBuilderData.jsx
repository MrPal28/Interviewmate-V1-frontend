// Array 1: Configuration
const templates = [
    { name: 'Modern', color: 'from-blue-600 to-blue-400' },
    { name: 'Classic', color: 'from-gray-800 to-gray-600' },
    { name: 'Creative', color: 'from-purple-600 to-pink-400' },
    { name: 'Minimal', color: 'from-slate-700 to-slate-500' },
    { name: 'Professional', color: 'from-indigo-600 to-indigo-400' },
    { name: 'Elegant', color: 'from-emerald-600 to-emerald-400' },
    { name: 'Bold', color: 'from-red-600 to-orange-400' },
    { name: 'Clean', color: 'from-cyan-600 to-blue-400' },
    { name: 'Vibrant', color: 'from-violet-600 to-fuchsia-400' },
    { name: 'Sophisticated', color: 'from-amber-700 to-orange-600' },
    { name: 'Modern Dark', color: 'from-slate-800 to-slate-600' },
    { name: 'Accent', color: 'from-teal-600 to-cyan-400' }
];

// Array 2: Components (A4 Optimized)
const ResumeTemplate = [
    // 1. Modern Template
    ({ data, color }) => (
        <div className="p-6 bg-white h-full text-sm">
            <div className={`bg-linear-to-r ${color} text-white p-6 mb-4 rounded`}>
                <h1 className="text-3xl font-bold">{data.personalInfo?.fullName}</h1>
                <p className="text-base opacity-90">{data.personalInfo?.location}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs mt-2">
                    {data.personalInfo?.email && <span>{data.personalInfo.email}</span>}
                    {data.personalInfo?.phone && <span>{data.personalInfo.phone}</span>}
                    {data.personalInfo?.linkedIn && <span>{data.personalInfo.linkedIn}</span>}
                    {data.personalInfo?.portfolio && <span>{data.personalInfo.portfolio}</span>}
                </div>
            </div>
            {data.summary && <div className="mb-4"><p className="text-gray-700 text-sm leading-snug">{data.summary}</p></div>}
            
            {data.experiences?.length > 0 && (
                <div className="mb-4">
                    <h2 className={`text-lg font-bold text-transparent bg-clip-text bg-linear-to-r ${color} mb-2`}>EXPERIENCE</h2>
                    {data.experiences.map((exp, i) => (
                        <div key={i} className="mb-3">
                            <h3 className="font-bold text-gray-800 text-sm">{exp.position}</h3>
                            <p className="text-xs text-gray-600 mb-1">{exp.company} | {exp.startDate} - {exp.current ? 'Present' : exp.endDate}</p>
                            <p className="text-gray-700 text-xs leading-snug">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.projects?.length > 0 && (
                <div className="mb-4">
                    <h2 className={`text-lg font-bold text-transparent bg-clip-text bg-linear-to-r ${color} mb-2`}>PROJECTS</h2>
                    {data.projects.map((proj, i) => (
                        <div key={i} className="mb-3">
                            <h3 className="font-bold text-gray-800 text-sm flex justify-between">
                                {proj.name}
                                {proj.link && <a href={proj.link} className="text-[10px] text-blue-500 font-normal">Link</a>}
                            </h3>
                            <p className="text-gray-700 text-xs leading-snug">{proj.description}</p>
                            <p className="text-[10px] text-gray-500 mt-0.5">Tech: {proj.technologies?.join(', ')}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.education?.length > 0 && (
                <div className="mb-4">
                    <h2 className={`text-lg font-bold text-transparent bg-clip-text bg-linear-to-r ${color} mb-2`}>EDUCATION</h2>
                    {data.education.map((edu, i) => (
                        <div key={i} className="mb-2">
                            <h3 className="font-bold text-gray-800 text-sm">{edu.degree} {edu.field && `- ${edu.field}`}</h3>
                            <p className="text-xs text-gray-600">{edu.institution} | {edu.startDate} - {edu.endDate} {edu.gpa && `| GPA: ${edu.gpa}`}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.skills?.length > 0 && (
                <div>
                    <h2 className={`text-lg font-bold text-transparent bg-clip-text bg-linear-to-r ${color} mb-2`}>SKILLS</h2>
                    <div className="flex flex-wrap gap-2">
                        {data.skills.flatMap(s => s.items).map((skill, i) => (
                            <span key={i} className={`px-2 py-0.5 bg-linear-to-r ${color} text-white rounded-full text-xs`}>{skill}</span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    ),

    // 2. Classic Template
    ({ data }) => (
        <div className="p-6 bg-white h-full text-sm">
            <div className="border-b-2 border-gray-800 pb-4 mb-4">
                <h1 className="text-2xl font-bold text-gray-800">{data.personalInfo?.fullName}</h1>
                <div className="flex flex-wrap gap-3 text-xs text-gray-600 mt-1">
                    <span>{data.personalInfo?.email}</span>
                    <span>{data.personalInfo?.phone}</span>
                    <span>{data.personalInfo?.location}</span>
                    {data.personalInfo?.linkedIn && <span>{data.personalInfo.linkedIn}</span>}
                    {data.personalInfo?.portfolio && <span>{data.personalInfo.portfolio}</span>}
                </div>
            </div>
            {data.summary && <div className="mb-4 text-xs text-gray-700 leading-relaxed">{data.summary}</div>}
            
            {data.experiences?.length > 0 && (
                <div className="mb-4">
                    <h2 className="text-base font-bold text-gray-800 border-b border-gray-300 pb-1 mb-2">EXPERIENCE</h2>
                    {data.experiences.map((exp, i) => (
                        <div key={i} className="mb-3">
                            <div className="flex justify-between items-baseline">
                                <h3 className="font-bold text-gray-800 text-sm">{exp.position}</h3>
                                <span className="text-xs text-gray-600">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                            </div>
                            <p className="text-xs text-gray-600 italic mb-1">{exp.company}</p>
                            <p className="text-xs text-gray-700 leading-snug">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.projects?.length > 0 && (
                <div className="mb-4">
                    <h2 className="text-base font-bold text-gray-800 border-b border-gray-300 pb-1 mb-2">PROJECTS</h2>
                    {data.projects.map((proj, i) => (
                        <div key={i} className="mb-3">
                            <div className="flex justify-between items-baseline">
                                <h3 className="font-bold text-gray-800 text-sm">{proj.name}</h3>
                                {proj.link && <span className="text-[10px] text-gray-500">{proj.link}</span>}
                            </div>
                            <p className="text-xs text-gray-700 leading-snug mb-0.5">{proj.description}</p>
                            <p className="text-[10px] text-gray-500 italic">Technologies: {proj.technologies?.join(', ')}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.education?.length > 0 && (
                <div className="mb-4">
                    <h2 className="text-base font-bold text-gray-800 border-b border-gray-300 pb-1 mb-2">EDUCATION</h2>
                    {data.education.map((edu, i) => (
                        <div key={i} className="mb-2">
                            <div className="flex justify-between items-baseline">
                                <h3 className="font-bold text-gray-800 text-sm">{edu.degree} {edu.field && `(${edu.field})`}</h3>
                                <span className="text-xs text-gray-600">{edu.startDate} - {edu.endDate}</span>
                            </div>
                            <p className="text-xs text-gray-600">{edu.institution} {edu.gpa && `| GPA: ${edu.gpa}`}</p>
                        </div>
                    ))}
                </div>
            )}
            
            {data.skills?.length > 0 && (
                <div>
                    <h2 className="text-base font-bold text-gray-800 border-b border-gray-300 pb-1 mb-2">SKILLS</h2>
                    <p className="text-xs text-gray-700 leading-relaxed">{data.skills.flatMap(s => s.items).join(' • ')}</p>
                </div>
            )}
        </div>
    ),

    // 3. Creative Template
    ({ data, color }) => (
        <div className="p-6 bg-linear-to-br from-purple-50 to-pink-50 h-full text-sm">
            <div className={`bg-linear-to-r ${color} text-white rounded p-5 mb-5`}>
                <h1 className="text-3xl font-bold">{data.personalInfo?.fullName}</h1>
                <p className="text-base">{data.personalInfo?.location}</p>
                <div className="flex flex-wrap gap-3 text-xs mt-1 opacity-90">
                    {data.personalInfo?.email} | {data.personalInfo?.phone}
                    {data.personalInfo?.linkedIn && ` | ${data.personalInfo.linkedIn}`}
                </div>
            </div>
            {data.summary && <div className="mb-5 text-gray-700 italic text-xs leading-relaxed">{data.summary}</div>}
            <div className="grid grid-cols-2 gap-5">
                <div>
                    {data.experiences?.length > 0 && (
                        <div className="mb-4">
                            <h2 className={`text-base font-bold text-transparent bg-clip-text bg-linear-to-r ${color} mb-2`}>Experience</h2>
                            {data.experiences.map((exp, i) => (
                                <div key={i} className="mb-2 bg-white p-2 rounded shadow-sm">
                                    <h3 className="font-bold text-gray-800 text-sm">{exp.position}</h3>
                                    <p className="text-xs text-gray-600">{exp.company}</p>
                                    <p className="text-[10px] text-gray-400">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</p>
                                </div>
                            ))}
                        </div>
                    )}
                    
                    {data.projects?.length > 0 && (
                        <div className="mb-4">
                            <h2 className={`text-base font-bold text-transparent bg-clip-text bg-linear-to-r ${color} mb-2`}>Projects</h2>
                            {data.projects.map((proj, i) => (
                                <div key={i} className="mb-2 bg-white p-2 rounded shadow-sm">
                                    <h3 className="font-bold text-gray-800 text-sm">{proj.name}</h3>
                                    <p className="text-[10px] text-gray-500 mt-1 line-clamp-2">{proj.description}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                <div>
                    {data.education?.length > 0 && (
                        <div className="mb-4">
                            <h2 className={`text-base font-bold text-transparent bg-clip-text bg-linear-to-r ${color} mb-2`}>Education</h2>
                            {data.education.map((edu, i) => (
                                <div key={i} className="mb-2 bg-white p-2 rounded shadow-sm">
                                    <h3 className="font-bold text-gray-800 text-sm">{edu.degree}</h3>
                                    <p className="text-xs text-gray-600">{edu.institution}</p>
                                    <p className="text-[10px] text-gray-400">{edu.startDate} - {edu.endDate}</p>
                                </div>
                            ))}
                        </div>
                    )}
                    {data.skills?.length > 0 && (
                        <div className="mt-4">
                            <h2 className={`text-base font-bold text-transparent bg-clip-text bg-linear-to-r ${color} mb-2`}>Skills</h2>
                            <div className="flex flex-wrap gap-1.5">
                                {data.skills.flatMap(s => s.items).map((skill, i) => (
                                    <span key={i} className="px-2 py-0.5 bg-white rounded-full text-[10px] text-gray-700 border border-gray-100">{skill}</span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    ),

    // 4. Minimal Template
    ({ data }) => (
        <div className="p-6 bg-white h-full text-sm">
            <div className="mb-6">
                <h1 className="text-2xl font-light text-gray-900">{data.personalInfo?.fullName}</h1>
                <div className="text-xs text-gray-600 mt-1">
                    {[data.personalInfo?.email, data.personalInfo?.phone, data.personalInfo?.location, data.personalInfo?.linkedIn].filter(Boolean).join(' • ')}
                </div>
            </div>
            {data.summary && <div className="mb-6 text-gray-700 text-xs leading-relaxed">{data.summary}</div>}
            
            {data.experiences?.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-base font-semibold text-gray-900 mb-3 uppercase tracking-wider">Experience</h2>
                    {data.experiences.map((exp, i) => (
                        <div key={i} className="mb-3">
                            <h3 className="font-semibold text-gray-900 text-sm">{exp.position}</h3>
                            <p className="text-xs text-gray-600">{exp.company} • {exp.startDate} - {exp.current ? 'Present' : exp.endDate}</p>
                            <p className="text-gray-700 mt-1 text-xs leading-snug">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.projects?.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-base font-semibold text-gray-900 mb-3 uppercase tracking-wider">Projects</h2>
                    {data.projects.map((proj, i) => (
                        <div key={i} className="mb-3">
                            <h3 className="font-semibold text-gray-900 text-sm">{proj.name}</h3>
                            <p className="text-gray-700 mt-0.5 text-xs leading-snug">{proj.description}</p>
                            <p className="text-[10px] text-gray-500 mt-1">{proj.technologies?.join(' • ')}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.education?.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-base font-semibold text-gray-900 mb-3 uppercase tracking-wider">Education</h2>
                    {data.education.map((edu, i) => (
                        <div key={i} className="mb-2">
                            <h3 className="font-semibold text-gray-900 text-sm">{edu.degree} {edu.field && `(${edu.field})`}</h3>
                            <p className="text-xs text-gray-600">{edu.institution} • {edu.startDate} - {edu.endDate}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.skills?.length > 0 && (
                <div>
                    <h2 className="text-base font-semibold text-gray-900 mb-3 uppercase tracking-wider">Skills</h2>
                    <p className="text-gray-700 text-xs">{data.skills.flatMap(s => s.items).join(', ')}</p>
                </div>
            )}
        </div>
    ),

    // 5. Professional Template
    ({ data, color }) => (
        <div className="p-6 bg-white h-full text-sm">
            <div className={`border-l-4 border-gradient-to-b from-indigo-600 pl-5 mb-6`} style={{ borderLeftColor: '#4f46e5' }}>
                <h1 className="text-2xl font-bold text-gray-900">{data.personalInfo?.fullName}</h1>
                <p className="text-gray-600 text-xs">{data.personalInfo?.location}</p>
                <div className="text-xs text-gray-600 mt-0.5">
                    {[data.personalInfo?.email, data.personalInfo?.phone, data.personalInfo?.linkedIn].filter(Boolean).join(' | ')}
                </div>
            </div>
            {data.summary && <div className="mb-6 p-3 bg-indigo-50 text-gray-700 rounded text-xs leading-relaxed">{data.summary}</div>}
            
            {data.experiences?.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-base font-bold text-gray-900 mb-3" style={{ color: '#4f46e5' }}>EXPERIENCE</h2>
                    {data.experiences.map((exp, i) => (
                        <div key={i} className="mb-3">
                            <div className="flex justify-between items-start">
                                <h3 className="font-bold text-gray-900 text-sm">{exp.position}</h3>
                                <span className="text-[10px] text-gray-600">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                            </div>
                            <p className="text-xs font-semibold text-gray-700">{exp.company}</p>
                            <p className="text-gray-700 text-xs mt-1 leading-snug">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.projects?.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-base font-bold text-gray-900 mb-3" style={{ color: '#4f46e5' }}>PROJECTS</h2>
                    {data.projects.map((proj, i) => (
                        <div key={i} className="mb-3">
                            <div className="flex justify-between items-start">
                                <h3 className="font-bold text-gray-900 text-sm">{proj.name}</h3>
                            </div>
                            <p className="text-gray-700 text-xs mt-1 leading-snug">{proj.description}</p>
                            <p className="text-[10px] text-gray-500 mt-1 font-mono">[{proj.technologies?.join(', ')}]</p>
                        </div>
                    ))}
                </div>
            )}

            {data.education?.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-base font-bold text-gray-900 mb-3" style={{ color: '#4f46e5' }}>EDUCATION</h2>
                    {data.education.map((edu, i) => (
                        <div key={i} className="mb-2">
                            <h3 className="font-bold text-gray-900 text-sm">{edu.degree} {edu.field && `in ${edu.field}`}</h3>
                            <p className="text-xs text-gray-700">{edu.institution} • {edu.startDate} - {edu.endDate}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.skills?.length > 0 && (
                <div>
                    <h2 className="text-base font-bold text-gray-900 mb-3" style={{ color: '#4f46e5' }}>SKILLS</h2>
                    <div className="flex flex-wrap gap-2">
                        {data.skills.flatMap(s => s.items).map((skill, i) => (
                            <span key={i} className="px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded text-[10px] font-semibold">{skill}</span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    ),

    // 6. Elegant Template
    ({ data, color }) => (
        <div className="p-6 bg-white h-full text-sm">
            <div className="text-center mb-6">
                <h1 className="text-3xl font-light text-gray-900 tracking-wide">{data.personalInfo?.fullName}</h1>
                <div className="w-12 h-0.5 bg-linear-to-r from-emerald-600 to-emerald-400 mx-auto mt-2 mb-3"></div>
                <p className="text-gray-600 text-xs">{data.personalInfo?.location}</p>
                <div className="text-[10px] text-gray-600 tracking-wide mt-1">
                    {[data.personalInfo?.email, data.personalInfo?.phone, data.personalInfo?.linkedIn].filter(Boolean).join(' | ')}
                </div>
            </div>
            {data.summary && <div className="mb-6 text-center text-gray-700 italic text-xs leading-relaxed max-w-lg mx-auto">{data.summary}</div>}
            
            {data.experiences?.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-center text-base font-light text-gray-900 mb-3 tracking-wide uppercase">Experience</h2>
                    {data.experiences.map((exp, i) => (
                        <div key={i} className="mb-3 pb-3 border-b border-gray-100 last:border-0">
                            <h3 className="font-semibold text-gray-900 text-sm">{exp.position}</h3>
                            <p className="text-xs text-gray-600">{exp.company} • {exp.startDate} - {exp.current ? 'Present' : exp.endDate}</p>
                            <p className="text-gray-700 text-xs mt-1 leading-snug">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.projects?.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-center text-base font-light text-gray-900 mb-3 tracking-wide uppercase">Projects</h2>
                    {data.projects.map((proj, i) => (
                        <div key={i} className="mb-3 pb-3 border-b border-gray-100 last:border-0">
                            <h3 className="font-semibold text-gray-900 text-sm">{proj.name}</h3>
                            <p className="text-gray-700 text-xs mt-1 leading-snug">{proj.description}</p>
                            <p className="text-[10px] text-gray-500 mt-1 italic">{proj.technologies?.join(', ')}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.education?.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-center text-base font-light text-gray-900 mb-3 tracking-wide uppercase">Education</h2>
                    {data.education.map((edu, i) => (
                        <div key={i} className="mb-2 pb-2 border-b border-gray-100 last:border-0">
                            <h3 className="font-semibold text-gray-900 text-sm">{edu.degree} {edu.field && `- ${edu.field}`}</h3>
                            <p className="text-xs text-gray-600">{edu.institution} • {edu.startDate} - {edu.endDate}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.skills?.length > 0 && (
                <div className="text-center">
                    <h2 className="text-base font-light text-gray-900 mb-3 tracking-wide uppercase">Skills</h2>
                    <div className="flex flex-wrap justify-center gap-1.5">
                        {data.skills.flatMap(s => s.items).map((skill, i) => (
                            <span key={i} className="px-3 py-1 border border-emerald-600 text-emerald-600 rounded-full text-[10px] uppercase tracking-wider">{skill}</span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    ),

    // 7. Bold Template
    ({ data, color }) => (
        <div className="p-6 bg-gray-50 h-full text-sm">
            <div className={`bg-linear-to-r ${color} text-white p-6 mb-6 rounded-sm`}>
                <h1 className="text-4xl font-black">{data.personalInfo?.fullName}</h1>
                <p className="text-base font-semibold mt-1 opacity-90">{data.personalInfo?.location}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs mt-2 font-semibold opacity-80">
                    {data.personalInfo?.email} | {data.personalInfo?.phone}
                    {data.personalInfo?.linkedIn && ` | ${data.personalInfo.linkedIn}`}
                </div>
            </div>
            {data.summary && <div className="mb-6 bg-white p-4 text-gray-700 rounded text-xs leading-relaxed shadow-sm">{data.summary}</div>}
            
            {data.experiences?.length > 0 && (
                <div className="mb-6">
                    <h2 className={`text-xl font-black text-transparent bg-clip-text bg-linear-to-r ${color} mb-3 uppercase`}>EXPERIENCE</h2>
                    {data.experiences.map((exp, i) => (
                        <div key={i} className="mb-3 bg-white p-3 rounded shadow-sm">
                            <h3 className="font-black text-gray-900 text-sm">{exp.position}</h3>
                            <p className="font-semibold text-gray-700 text-xs">{exp.company}</p>
                            <p className="text-[10px] text-gray-500">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</p>
                            <p className="text-gray-700 text-xs mt-1 leading-snug">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.projects?.length > 0 && (
                <div className="mb-6">
                    <h2 className={`text-xl font-black text-transparent bg-clip-text bg-linear-to-r ${color} mb-3 uppercase`}>PROJECTS</h2>
                    {data.projects.map((proj, i) => (
                        <div key={i} className="mb-3 bg-white p-3 rounded shadow-sm">
                            <h3 className="font-black text-gray-900 text-sm">{proj.name}</h3>
                            <p className="text-gray-700 text-xs mt-1 leading-snug">{proj.description}</p>
                            <p className="text-[10px] text-gray-500 mt-1 font-bold">{proj.technologies?.join(' • ')}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.education?.length > 0 && (
                <div className="mb-6">
                    <h2 className={`text-xl font-black text-transparent bg-clip-text bg-linear-to-r ${color} mb-3 uppercase`}>EDUCATION</h2>
                    {data.education.map((edu, i) => (
                        <div key={i} className="mb-2 bg-white p-3 rounded shadow-sm">
                            <h3 className="font-black text-gray-900 text-sm">{edu.degree}</h3>
                            <p className="font-semibold text-gray-700 text-xs">{edu.institution}</p>
                            <p className="text-[10px] text-gray-500">{edu.startDate} - {edu.endDate}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.skills?.length > 0 && (
                <div>
                    <h2 className={`text-xl font-black text-transparent bg-clip-text bg-linear-to-r ${color} mb-3 uppercase`}>SKILLS</h2>
                    <div className="flex flex-wrap gap-2">
                        {data.skills.flatMap(s => s.items).map((skill, i) => (
                            <span key={i} className={`px-3 py-1 bg-linear-to-r ${color} text-white rounded font-bold text-[10px]`}>{skill}</span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    ),

    // 8. Clean Template
    ({ data, color }) => (
        <div className="p-6 bg-white h-full text-sm">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">{data.personalInfo?.fullName}</h1>
                    <p className="text-gray-600 mt-0.5 text-xs">{data.personalInfo?.location}</p>
                </div>
                <div className="text-right text-xs text-gray-600">
                    {data.personalInfo?.email}<br />
                    {data.personalInfo?.phone}<br />
                    {data.personalInfo?.linkedIn}
                </div>
            </div>
            {data.summary && <div className="mb-6 pb-6 border-b border-cyan-500 text-gray-700 text-xs leading-relaxed">{data.summary}</div>}
            
            {data.experiences?.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-base font-bold text-gray-900 border-b border-cyan-500 pb-1 mb-3">Experience</h2>
                    {data.experiences.map((exp, i) => (
                        <div key={i} className="mb-3">
                            <div className="flex justify-between items-baseline">
                                <h3 className="font-bold text-gray-900 text-sm">{exp.position}</h3>
                                <span className="text-[10px] text-gray-600">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                            </div>
                            <p className="text-xs text-gray-600 font-semibold">{exp.company}</p>
                            <p className="text-gray-700 text-xs mt-1 leading-snug">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.projects?.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-base font-bold text-gray-900 border-b border-cyan-500 pb-1 mb-3">Projects</h2>
                    {data.projects.map((proj, i) => (
                        <div key={i} className="mb-3">
                            <h3 className="font-bold text-gray-900 text-sm">{proj.name}</h3>
                            <p className="text-gray-700 text-xs mt-1 leading-snug">{proj.description}</p>
                            <p className="text-[10px] text-gray-500 mt-0.5">{proj.technologies?.join(' | ')}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.education?.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-base font-bold text-gray-900 border-b border-cyan-500 pb-1 mb-3">Education</h2>
                    {data.education.map((edu, i) => (
                        <div key={i} className="mb-2">
                            <h3 className="font-bold text-gray-900 text-sm">{edu.degree} {edu.field && `(${edu.field})`}</h3>
                            <p className="text-xs text-gray-600">{edu.institution} • {edu.startDate} - {edu.endDate}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.skills?.length > 0 && (
                <div>
                    <h2 className="text-base font-bold text-gray-900 border-b border-cyan-500 pb-1 mb-3">Skills</h2>
                    <div className="flex flex-wrap gap-2">
                        {data.skills.flatMap(s => s.items).map((skill, i) => (
                            <span key={i} className="px-2 py-0.5 bg-cyan-100 text-cyan-700 rounded text-xs">{skill}</span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    ),

    // 9. Vibrant Template
    ({ data, color }) => (
        <div className="p-6 bg-white h-full text-sm">
            <div className="grid grid-cols-3 gap-6 mb-6">
                <div className={`col-span-2 border-l-4 pl-4`} style={{ borderLeftColor: '#7c3aed' }}>
                    <h1 className="text-3xl font-black text-gray-900 leading-tight">{data.personalInfo?.fullName}</h1>
                    <p className="text-gray-700 font-semibold mt-1 text-xs">{data.personalInfo?.location}</p>
                </div>
                <div className="text-right">
                    <p className="text-[10px] text-gray-600">{data.personalInfo?.email}</p>
                    <p className="text-[10px] text-gray-600">{data.personalInfo?.phone}</p>
                    {data.personalInfo?.linkedIn && <p className="text-[10px] text-gray-600 break-all">{data.personalInfo.linkedIn}</p>}
                </div>
            </div>
            {data.summary && <div className="mb-6 p-3 bg-violet-50 text-gray-700 rounded text-xs leading-relaxed">{data.summary}</div>}
            
            <div className="grid grid-cols-2 gap-6">
                <div>
                    {data.experiences?.length > 0 && (
                        <div className="mb-6">
                            <h2 className="text-base font-black text-violet-600 mb-3 pb-1 border-b border-violet-200">EXPERIENCE</h2>
                            {data.experiences.map((exp, i) => (
                                <div key={i} className="mb-3">
                                    <h3 className="font-bold text-gray-900 text-sm">{exp.position}</h3>
                                    <p className="text-[10px] text-gray-600 font-semibold">{exp.company}</p>
                                    <p className="text-[10px] text-gray-500">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</p>
                                </div>
                            ))}
                        </div>
                    )}

                    {data.projects?.length > 0 && (
                        <div>
                            <h2 className="text-base font-black text-violet-600 mb-3 pb-1 border-b border-violet-200">PROJECTS</h2>
                            {data.projects.map((proj, i) => (
                                <div key={i} className="mb-3">
                                    <h3 className="font-bold text-gray-900 text-sm">{proj.name}</h3>
                                    <p className="text-[10px] text-gray-600 line-clamp-2">{proj.description}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                <div>
                    {data.education?.length > 0 && (
                        <div>
                            <h2 className="text-base font-black text-fuchsia-600 mb-3 pb-1 border-b border-fuchsia-200">EDUCATION</h2>
                            {data.education.map((edu, i) => (
                                <div key={i} className="mb-3">
                                    <h3 className="font-bold text-gray-900 text-sm">{edu.degree}</h3>
                                    <p className="text-[10px] text-gray-600">{edu.institution}</p>
                                    <p className="text-[10px] text-gray-500">{edu.startDate} - {edu.endDate}</p>
                                </div>
                            ))}
                        </div>
                    )}
                    
                    {data.skills?.length > 0 && (
                        <div className="mt-6">
                            <h2 className="text-base font-black text-violet-600 mb-3 pb-1 border-b border-violet-200">SKILLS</h2>
                            <div className="flex flex-wrap gap-1.5">
                                {data.skills.flatMap(s => s.items).map((skill, i) => (
                                    <span key={i} className="px-2 py-0.5 bg-linear-to-r from-violet-500 to-fuchsia-500 text-white rounded-full text-[10px] font-semibold">{skill}</span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    ),

    // 10. Sophisticated Template
    ({ data }) => (
        <div className="p-6 bg-white h-full text-sm">
            <div className="mb-6 pb-4 border-b-2 border-amber-700">
                <h1 className="text-3xl font-serif text-amber-900">{data.personalInfo?.fullName}</h1>
                <div className="flex flex-wrap gap-4 text-xs text-amber-800 mt-1 font-semibold">
                    {[data.personalInfo?.email, data.personalInfo?.phone, data.personalInfo?.location, data.personalInfo?.linkedIn].filter(Boolean).join(' • ')}
                </div>
            </div>
            {data.summary && <div className="mb-6 text-gray-700 text-xs italic leading-relaxed">{data.summary}</div>}
            
            {data.experiences?.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-xs font-black text-amber-900 tracking-widest mb-3 pb-1 border-b border-amber-300">PROFESSIONAL EXPERIENCE</h2>
                    {data.experiences.map((exp, i) => (
                        <div key={i} className="mb-3">
                            <div className="flex justify-between items-baseline">
                                <h3 className="font-semibold text-amber-900 text-sm">{exp.position}</h3>
                                <p className="text-[10px] text-gray-600">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</p>
                            </div>
                            <p className="text-xs text-amber-800 font-semibold mb-0.5">{exp.company}</p>
                            <p className="text-xs text-gray-700 leading-snug">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.projects?.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-xs font-black text-amber-900 tracking-widest mb-3 pb-1 border-b border-amber-300">PROJECTS</h2>
                    {data.projects.map((proj, i) => (
                        <div key={i} className="mb-3">
                            <h3 className="font-semibold text-amber-900 text-sm">{proj.name}</h3>
                            <p className="text-xs text-gray-700 leading-snug">{proj.description}</p>
                            <p className="text-[10px] text-amber-800 mt-0.5 italic">{proj.technologies?.join(' • ')}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.education?.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-xs font-black text-amber-900 tracking-widest mb-3 pb-1 border-b border-amber-300">EDUCATION</h2>
                    {data.education.map((edu, i) => (
                        <div key={i} className="mb-2">
                            <h3 className="font-semibold text-amber-900 text-sm">{edu.degree} {edu.field && `in ${edu.field}`}</h3>
                            <p className="text-xs text-amber-800">{edu.institution} • {edu.startDate} - {edu.endDate}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.skills?.length > 0 && (
                <div>
                    <h2 className="text-xs font-black text-amber-900 tracking-widest mb-3 pb-1 border-b border-amber-300">CORE COMPETENCIES</h2>
                    <div className="grid grid-cols-2 gap-2 text-xs text-gray-700">
                        {data.skills.map((skillGroup, i) => (
                            <div key={i}>
                                <strong className="text-amber-900">{skillGroup.category}: </strong>
                                {skillGroup.items?.join(', ')}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    ),

    // 11. Modern Dark Template
    ({ data }) => (
        <div className="p-6 bg-gray-900 text-white h-263 text-sm">
            <div className="mb-6 pb-4 border-b border-gray-700">
                <h1 className="text-3xl font-bold">{data.personalInfo?.fullName}</h1>
                <p className="text-gray-400 mt-0.5 text-xs">{data.personalInfo?.location}</p>
                <div className="flex flex-wrap gap-4 text-xs text-gray-400 mt-2">
                    {[data.personalInfo?.email, data.personalInfo?.phone, data.personalInfo?.linkedIn].filter(Boolean).join(' | ')}
                </div>
            </div>
            {data.summary && <div className="mb-6 text-gray-300 text-xs leading-relaxed">{data.summary}</div>}
            
            {data.experiences?.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-base font-bold text-white mb-3 pb-1 border-b border-gray-700">EXPERIENCE</h2>
                    {data.experiences.map((exp, i) => (
                        <div key={i} className="mb-3">
                            <h3 className="font-bold text-white text-sm">{exp.position}</h3>
                            <p className="text-xs text-gray-400 mb-0.5">{exp.company} • {exp.startDate} - {exp.current ? 'Present' : exp.endDate}</p>
                            <p className="text-gray-300 text-xs leading-snug">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.projects?.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-base font-bold text-white mb-3 pb-1 border-b border-gray-700">PROJECTS</h2>
                    {data.projects.map((proj, i) => (
                        <div key={i} className="mb-3">
                            <h3 className="font-bold text-white text-sm">{proj.name}</h3>
                            <p className="text-gray-300 text-xs mt-0.5 leading-snug">{proj.description}</p>
                            <p className="text-[10px] text-gray-500 mt-1">[{proj.technologies?.join(', ')}]</p>
                        </div>
                    ))}
                </div>
            )}

            {data.education?.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-base font-bold text-white mb-3 pb-1 border-b border-gray-700">EDUCATION</h2>
                    {data.education.map((edu, i) => (
                        <div key={i} className="mb-2">
                            <h3 className="font-bold text-white text-sm">{edu.degree}</h3>
                            <p className="text-xs text-gray-400">{edu.institution} • {edu.startDate} - {edu.endDate}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.skills?.length > 0 && (
                <div>
                    <h2 className="text-base font-bold text-white mb-3 pb-1 border-b border-gray-700">SKILLS</h2>
                    <div className="flex flex-wrap gap-2">
                        {data.skills.flatMap(s => s.items).map((skill, i) => (
                            <span key={i} className="px-2 py-0.5 bg-gray-800 text-gray-100 rounded text-xs border border-gray-700">{skill}</span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    ),

    // 12. Accent Template
    ({ data, color }) => (
        <div className="p-6 bg-white h-full text-sm">
            <div className="flex gap-5 mb-6">
                <div className={`w-1 bg-linear-to-b ${color}`}></div>
                <div className="flex-1">
                    <h1 className="text-3xl font-bold text-gray-900">{data.personalInfo?.fullName}</h1>
                    <p className="text-gray-600 text-xs">{data.personalInfo?.location}</p>
                    <div className="flex flex-wrap gap-3 text-xs text-gray-600 mt-1">
                        {[data.personalInfo?.email, data.personalInfo?.phone, data.personalInfo?.linkedIn].filter(Boolean).join(' | ')}
                    </div>
                </div>
            </div>
            {data.summary && <div className="mb-6 pl-5 border-l-4 border-teal-400 text-gray-700 text-xs leading-relaxed">{data.summary}</div>}
            
            {data.experiences?.length > 0 && (
                <div className="mb-6">
                    <div className="flex gap-5">
                        <div className={`w-1 bg-linear-to-b ${color}`}></div>
                        <div className="flex-1">
                            <h2 className="text-base font-bold text-gray-900 mb-3">EXPERIENCE</h2>
                            {data.experiences.map((exp, i) => (
                                <div key={i} className="mb-3">
                                    <h3 className="font-bold text-gray-900 text-sm">{exp.position}</h3>
                                    <p className="text-xs text-gray-600 mb-0.5">{exp.company} • {exp.startDate} - {exp.current ? 'Present' : exp.endDate}</p>
                                    <p className="text-gray-700 text-xs leading-snug">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {data.projects?.length > 0 && (
                <div className="mb-6">
                    <div className="flex gap-5">
                        <div className={`w-1 bg-linear-to-b ${color}`}></div>
                        <div className="flex-1">
                            <h2 className="text-base font-bold text-gray-900 mb-3">PROJECTS</h2>
                            {data.projects.map((proj, i) => (
                                <div key={i} className="mb-3">
                                    <h3 className="font-bold text-gray-900 text-sm">{proj.name}</h3>
                                    <p className="text-gray-700 text-xs leading-snug">{proj.description}</p>
                                    <p className="text-[10px] text-gray-500 mt-0.5">{proj.technologies?.join(', ')}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {data.education?.length > 0 && (
                <div className="mb-6">
                    <div className="flex gap-5">
                        <div className={`w-1 bg-linear-to-b ${color}`}></div>
                        <div className="flex-1">
                            <h2 className="text-base font-bold text-gray-900 mb-3">EDUCATION</h2>
                            {data.education.map((edu, i) => (
                                <div key={i} className="mb-2">
                                    <h3 className="font-bold text-gray-900 text-sm">{edu.degree}</h3>
                                    <p className="text-xs text-gray-600">{edu.institution} • {edu.startDate} - {edu.endDate}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {data.skills?.length > 0 && (
                <div>
                    <div className="flex gap-5">
                        <div className={`w-1 bg-linear-to-b ${color}`}></div>
                        <div className="flex-1">
                            <h2 className="text-base font-bold text-gray-900 mb-3">SKILLS</h2>
                            <div className="flex flex-wrap gap-2">
                                {data.skills.flatMap(s => s.items).map((skill, i) => (
                                    <span key={i} className={`px-2 py-0.5 bg-linear-to-r ${color} text-white rounded text-xs`}>{skill}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
];

export {templates, ResumeTemplate};