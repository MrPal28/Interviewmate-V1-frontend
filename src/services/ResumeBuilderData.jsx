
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
                <h1 className="text-3xl font-bold">{data.fullName}</h1>
                <p className="text-base opacity-90">{data.location}</p>
                <div className="flex gap-4 text-xs mt-2">
                    <span>{data.email}</span>
                    <span>{data.phone}</span>
                </div>
            </div>
            {data.summary && <div className="mb-4"><p className="text-gray-700 text-sm leading-snug">{data.summary}</p></div>}
            {data.experience.length > 0 && (
                <div className="mb-4">
                    <h2 className={`text-lg font-bold text-transparent bg-clip-text bg-linear-to-r ${color} mb-2`}>EXPERIENCE</h2>
                    {data.experience.map((exp, i) => (
                        <div key={i} className="mb-3">
                            <h3 className="font-bold text-gray-800 text-sm">{exp.position}</h3>
                            <p className="text-xs text-gray-600 mb-1">{exp.company} | {exp.duration}</p>
                            <p className="text-gray-700 text-xs leading-snug">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}
            {data.education.length > 0 && (
                <div className="mb-4">
                    <h2 className={`text-lg font-bold text-transparent bg-clip-text bg-linear-to-r ${color} mb-2`}>EDUCATION</h2>
                    {data.education.map((edu, i) => (
                        <div key={i} className="mb-2">
                            <h3 className="font-bold text-gray-800 text-sm">{edu.degree}</h3>
                            <p className="text-xs text-gray-600">{edu.school} | {edu.year}</p>
                        </div>
                    ))}
                </div>
            )}
            {data.skills.length > 0 && (
                <div>
                    <h2 className={`text-lg font-bold text-transparent bg-clip-text bg-linear-to-r ${color} mb-2`}>SKILLS</h2>
                    <div className="flex flex-wrap gap-2">
                        {data.skills.map((skill, i) => (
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
                <h1 className="text-2xl font-bold text-gray-800">{data.fullName}</h1>
                <div className="flex gap-3 text-xs text-gray-600 mt-1">
                    <span>{data.email}</span>
                    <span>{data.phone}</span>
                    <span>{data.location}</span>
                </div>
            </div>
            {data.summary && <div className="mb-4 text-xs text-gray-700 leading-relaxed">{data.summary}</div>}
            {data.experience.length > 0 && (
                <div className="mb-4">
                    <h2 className="text-base font-bold text-gray-800 border-b border-gray-300 pb-1 mb-2">EXPERIENCE</h2>
                    {data.experience.map((exp, i) => (
                        <div key={i} className="mb-3">
                            <div className="flex justify-between items-baseline">
                                <h3 className="font-bold text-gray-800 text-sm">{exp.position}</h3>
                                <span className="text-xs text-gray-600">{exp.duration}</span>
                            </div>
                            <p className="text-xs text-gray-600 italic mb-1">{exp.company}</p>
                            <p className="text-xs text-gray-700 leading-snug">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}
            {data.education.length > 0 && (
                <div className="mb-4">
                    <h2 className="text-base font-bold text-gray-800 border-b border-gray-300 pb-1 mb-2">EDUCATION</h2>
                    {data.education.map((edu, i) => (
                        <div key={i} className="mb-2">
                            <div className="flex justify-between items-baseline">
                                <h3 className="font-bold text-gray-800 text-sm">{edu.degree}</h3>
                                <span className="text-xs text-gray-600">{edu.year}</span>
                            </div>
                            <p className="text-xs text-gray-600">{edu.school}</p>
                        </div>
                    ))}
                </div>
            )}
            {data.skills.length > 0 && (
                <div>
                    <h2 className="text-base font-bold text-gray-800 border-b border-gray-300 pb-1 mb-2">SKILLS</h2>
                    <p className="text-xs text-gray-700 leading-relaxed">{data.skills.join(' • ')}</p>
                </div>
            )}
        </div>
    ),

    // 3. Creative Template
    ({ data, color }) => (
        <div className="p-6 bg-linear-to-br from-purple-50 to-pink-50 h-full text-sm">
            <div className={`bg-linear-to-r ${color} text-white rounded p-5 mb-5`}>
                <h1 className="text-3xl font-bold">{data.fullName}</h1>
                <p className="text-base">{data.location}</p>
                <div className="flex gap-3 text-xs mt-1 opacity-90">{data.email} | {data.phone}</div>
            </div>
            {data.summary && <div className="mb-5 text-gray-700 italic text-xs leading-relaxed">{data.summary}</div>}
            <div className="grid grid-cols-2 gap-5">
                <div>
                    {data.experience.length > 0 && (
                        <div className="mb-4">
                            <h2 className={`text-base font-bold text-transparent bg-clip-text bg-linear-to-r ${color} mb-2`}>Experience</h2>
                            {data.experience.map((exp, i) => (
                                <div key={i} className="mb-2 bg-white p-2 rounded shadow-sm">
                                    <h3 className="font-bold text-gray-800 text-sm">{exp.position}</h3>
                                    <p className="text-xs text-gray-600">{exp.company}</p>
                                    <p className="text-[10px] text-gray-400">{exp.duration}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                <div>
                    {data.education.length > 0 && (
                        <div className="mb-4">
                            <h2 className={`text-base font-bold text-transparent bg-clip-text bg-linear-to-r ${color} mb-2`}>Education</h2>
                            {data.education.map((edu, i) => (
                                <div key={i} className="mb-2 bg-white p-2 rounded shadow-sm">
                                    <h3 className="font-bold text-gray-800 text-sm">{edu.degree}</h3>
                                    <p className="text-xs text-gray-600">{edu.school}</p>
                                </div>
                            ))}
                        </div>
                    )}
                    {data.skills.length > 0 && (
                        <div className="mt-4">
                            <h2 className={`text-base font-bold text-transparent bg-clip-text bg-linear-to-r ${color} mb-2`}>Skills</h2>
                            <div className="flex flex-wrap gap-1.5">
                                {data.skills.map((skill, i) => (
                                    <span key={i} className="px-2 py-0.5 bg-white rounded-full text-xs text-gray-700 border border-gray-100">{skill}</span>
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
                <h1 className="text-2xl font-light text-gray-900">{data.fullName}</h1>
                <div className="text-xs text-gray-600 mt-1">{data.email} • {data.phone} • {data.location}</div>
            </div>
            {data.summary && <div className="mb-6 text-gray-700 text-xs leading-relaxed">{data.summary}</div>}
            {data.experience.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-base font-semibold text-gray-900 mb-3 uppercase tracking-wider">Experience</h2>
                    {data.experience.map((exp, i) => (
                        <div key={i} className="mb-3">
                            <h3 className="font-semibold text-gray-900 text-sm">{exp.position}</h3>
                            <p className="text-xs text-gray-600">{exp.company} • {exp.duration}</p>
                            <p className="text-gray-700 mt-1 text-xs leading-snug">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}
            {data.education.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-base font-semibold text-gray-900 mb-3 uppercase tracking-wider">Education</h2>
                    {data.education.map((edu, i) => (
                        <div key={i} className="mb-2">
                            <h3 className="font-semibold text-gray-900 text-sm">{edu.degree}</h3>
                            <p className="text-xs text-gray-600">{edu.school} • {edu.year}</p>
                        </div>
                    ))}
                </div>
            )}
            {data.skills.length > 0 && (
                <div>
                    <h2 className="text-base font-semibold text-gray-900 mb-3 uppercase tracking-wider">Skills</h2>
                    <p className="text-gray-700 text-xs">{data.skills.join(', ')}</p>
                </div>
            )}
        </div>
    ),

    // 5. Professional Template
    ({ data, color }) => (
        <div className="p-6 bg-white h-full text-sm">
            <div className={`border-l-4 border-gradient-to-b from-indigo-600 pl-5 mb-6`} style={{ borderLeftColor: '#4f46e5' }}>
                <h1 className="text-2xl font-bold text-gray-900">{data.fullName}</h1>
                <p className="text-gray-600 text-xs">{data.location}</p>
                <div className="text-xs text-gray-600 mt-0.5">{data.email} | {data.phone}</div>
            </div>
            {data.summary && <div className="mb-6 p-3 bg-indigo-50 text-gray-700 rounded text-xs leading-relaxed">{data.summary}</div>}
            {data.experience.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-base font-bold text-gray-900 mb-3" style={{ color: '#4f46e5' }}>EXPERIENCE</h2>
                    {data.experience.map((exp, i) => (
                        <div key={i} className="mb-3">
                            <div className="flex justify-between items-start">
                                <h3 className="font-bold text-gray-900 text-sm">{exp.position}</h3>
                                <span className="text-[10px] text-gray-600">{exp.duration}</span>
                            </div>
                            <p className="text-xs font-semibold text-gray-700">{exp.company}</p>
                            <p className="text-gray-700 text-xs mt-1 leading-snug">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}
            {data.education.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-base font-bold text-gray-900 mb-3" style={{ color: '#4f46e5' }}>EDUCATION</h2>
                    {data.education.map((edu, i) => (
                        <div key={i} className="mb-2">
                            <h3 className="font-bold text-gray-900 text-sm">{edu.degree}</h3>
                            <p className="text-xs text-gray-700">{edu.school} • {edu.year}</p>
                        </div>
                    ))}
                </div>
            )}
            {data.skills.length > 0 && (
                <div>
                    <h2 className="text-base font-bold text-gray-900 mb-3" style={{ color: '#4f46e5' }}>SKILLS</h2>
                    <div className="flex flex-wrap gap-2">
                        {data.skills.map((skill, i) => (
                            <span key={i} className="px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded text-xs">{skill}</span>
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
                <h1 className="text-3xl font-light text-gray-900 tracking-wide">{data.fullName}</h1>
                <div className="w-12 h-0.5 bg-linear-to-r from-emerald-600 to-emerald-400 mx-auto mt-2 mb-3"></div>
                <p className="text-gray-600 text-xs">{data.location}</p>
                <div className="text-xs text-gray-600 tracking-wide mt-1">{data.email} | {data.phone}</div>
            </div>
            {data.summary && <div className="mb-6 text-center text-gray-700 italic text-xs leading-relaxed max-w-lg mx-auto">{data.summary}</div>}
            {data.experience.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-center text-base font-light text-gray-900 mb-3 tracking-wide uppercase">Experience</h2>
                    {data.experience.map((exp, i) => (
                        <div key={i} className="mb-3 pb-3 border-b border-gray-100 last:border-0">
                            <h3 className="font-semibold text-gray-900 text-sm">{exp.position}</h3>
                            <p className="text-xs text-gray-600">{exp.company} • {exp.duration}</p>
                            <p className="text-gray-700 text-xs mt-1 leading-snug">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}
            {data.education.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-center text-base font-light text-gray-900 mb-3 tracking-wide uppercase">Education</h2>
                    {data.education.map((edu, i) => (
                        <div key={i} className="mb-2 pb-2 border-b border-gray-100 last:border-0">
                            <h3 className="font-semibold text-gray-900 text-sm">{edu.degree}</h3>
                            <p className="text-xs text-gray-600">{edu.school} • {edu.year}</p>
                        </div>
                    ))}
                </div>
            )}
            {data.skills.length > 0 && (
                <div className="text-center">
                    <h2 className="text-base font-light text-gray-900 mb-3 tracking-wide uppercase">Skills</h2>
                    <div className="flex flex-wrap justify-center gap-1.5">
                        {data.skills.map((skill, i) => (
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
                <h1 className="text-4xl font-black">{data.fullName}</h1>
                <p className="text-base font-semibold mt-1 opacity-90">{data.location}</p>
                <div className="flex gap-4 text-xs mt-2 font-semibold opacity-80">{data.email} | {data.phone}</div>
            </div>
            {data.summary && <div className="mb-6 bg-white p-4 text-gray-700 rounded text-xs leading-relaxed shadow-sm">{data.summary}</div>}
            {data.experience.length > 0 && (
                <div className="mb-6">
                    <h2 className={`text-xl font-black text-transparent bg-clip-text bg-linear-to-r ${color} mb-3 uppercase`}>EXPERIENCE</h2>
                    {data.experience.map((exp, i) => (
                        <div key={i} className="mb-3 bg-white p-3 rounded shadow-sm">
                            <h3 className="font-black text-gray-900 text-sm">{exp.position}</h3>
                            <p className="font-semibold text-gray-700 text-xs">{exp.company}</p>
                            <p className="text-[10px] text-gray-500">{exp.duration}</p>
                            <p className="text-gray-700 text-xs mt-1 leading-snug">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}
            {data.education.length > 0 && (
                <div className="mb-6">
                    <h2 className={`text-xl font-black text-transparent bg-clip-text bg-linear-to-r ${color} mb-3 uppercase`}>EDUCATION</h2>
                    {data.education.map((edu, i) => (
                        <div key={i} className="mb-2 bg-white p-3 rounded shadow-sm">
                            <h3 className="font-black text-gray-900 text-sm">{edu.degree}</h3>
                            <p className="font-semibold text-gray-700 text-xs">{edu.school}</p>
                        </div>
                    ))}
                </div>
            )}
            {data.skills.length > 0 && (
                <div>
                    <h2 className={`text-xl font-black text-transparent bg-clip-text bg-linear-to-r ${color} mb-3 uppercase`}>SKILLS</h2>
                    <div className="flex flex-wrap gap-2">
                        {data.skills.map((skill, i) => (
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
                    <h1 className="text-2xl font-bold text-gray-900">{data.fullName}</h1>
                    <p className="text-gray-600 mt-0.5 text-xs">{data.location}</p>
                </div>
                <div className="text-right text-xs text-gray-600">{data.email}<br />{data.phone}</div>
            </div>
            {data.summary && <div className="mb-6 pb-6 border-b border-cyan-500 text-gray-700 text-xs leading-relaxed">{data.summary}</div>}
            {data.experience.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-base font-bold text-gray-900 border-b border-cyan-500 pb-1 mb-3">Experience</h2>
                    {data.experience.map((exp, i) =>
                    (
                        <div key={i} className="mb-3">
                            <div className="flex justify-between items-baseline">
                                <h3 className="font-bold text-gray-900 text-sm">{exp.position}</h3>
                                <span className="text-[10px] text-gray-600">{exp.duration}</span>
                            </div>
                            <p className="text-xs text-gray-600 font-semibold">{exp.company}</p>
                            <p className="text-gray-700 text-xs mt-1 leading-snug">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}
            {data.education.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-base font-bold text-gray-900 border-b border-cyan-500 pb-1 mb-3">Education</h2>
                    {data.education.map((edu, i) => (
                        <div key={i} className="mb-2">
                            <h3 className="font-bold text-gray-900 text-sm">{edu.degree}</h3>
                            <p className="text-xs text-gray-600">{edu.school} • {edu.year}</p>
                        </div>
                    ))}
                </div>
            )}
            {data.skills.length > 0 && (
                <div>
                    <h2 className="text-base font-bold text-gray-900 border-b border-cyan-500 pb-1 mb-3">Skills</h2>
                    <div className="flex flex-wrap gap-2">
                        {data.skills.map((skill, i) => (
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
                    <h1 className="text-3xl font-black text-gray-900 leading-tight">{data.fullName}</h1>
                    <p className="text-gray-700 font-semibold mt-1 text-xs">{data.location}</p>
                </div>
                <div className="text-right">
                    <p className="text-xs text-gray-600">{data.email}</p>
                    <p className="text-xs text-gray-600">{data.phone}</p>
                </div>
            </div>
            {data.summary && <div className="mb-6 p-3 bg-violet-50 text-gray-700 rounded text-xs leading-relaxed">{data.summary}</div>}
            <div className="grid grid-cols-2 gap-6">
                <div>
                    {data.experience.length > 0 && (
                        <div>
                            <h2 className="text-base font-black text-violet-600 mb-3 pb-1 border-b border-violet-200">EXPERIENCE</h2>
                            {data.experience.map((exp, i) => (
                                <div key={i} className="mb-3">
                                    <h3 className="font-bold text-gray-900 text-sm">{exp.position}</h3>
                                    <p className="text-[10px] text-gray-600 font-semibold">{exp.company}</p>
                                    <p className="text-[10px] text-gray-500">{exp.duration}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                <div>
                    {data.education.length > 0 && (
                        <div>
                            <h2 className="text-base font-black text-fuchsia-600 mb-3 pb-1 border-b border-fuchsia-200">EDUCATION</h2>
                            {data.education.map((edu, i) => (
                                <div key={i} className="mb-3">
                                    <h3 className="font-bold text-gray-900 text-sm">{edu.degree}</h3>
                                    <p className="text-[10px] text-gray-600">{edu.school}</p>
                                </div>
                            ))}
                        </div>
                    )}
                     {data.skills.length > 0 && (
                        <div className="mt-6">
                            <h2 className="text-base font-black text-violet-600 mb-3 pb-1 border-b border-violet-200">SKILLS</h2>
                            <div className="flex flex-wrap gap-1.5">
                                {data.skills.map((skill, i) => (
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
                <h1 className="text-3xl font-serif text-amber-900">{data.fullName}</h1>
                <div className="flex gap-4 text-xs text-amber-800 mt-1 font-semibold">{data.email} • {data.phone} • {data.location}</div>
            </div>
            {data.summary && <div className="mb-6 text-gray-700 text-xs italic leading-relaxed">{data.summary}</div>}
            {data.experience.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-xs font-black text-amber-900 tracking-widest mb-3 pb-1 border-b border-amber-300">PROFESSIONAL EXPERIENCE</h2>
                    {data.experience.map((exp, i) => (
                        <div key={i} className="mb-3">
                            <div className="flex justify-between items-baseline">
                                <h3 className="font-semibold text-amber-900 text-sm">{exp.position}</h3>
                                <p className="text-[10px] text-gray-600">{exp.duration}</p>
                            </div>
                            <p className="text-xs text-amber-800 font-semibold mb-0.5">{exp.company}</p>
                            <p className="text-xs text-gray-700 leading-snug">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}
            {data.education.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-xs font-black text-amber-900 tracking-widest mb-3 pb-1 border-b border-amber-300">EDUCATION</h2>
                    {data.education.map((edu, i) => (
                        <div key={i} className="mb-2">
                            <h3 className="font-semibold text-amber-900 text-sm">{edu.degree}</h3>
                            <p className="text-xs text-amber-800">{edu.school} • {edu.year}</p>
                        </div>
                    ))}
                </div>
            )}
            {data.skills.length > 0 && (
                <div>
                    <h2 className="text-xs font-black text-amber-900 tracking-widest mb-3 pb-1 border-b border-amber-300">CORE COMPETENCIES</h2>
                    <p className="text-xs text-gray-700 leading-relaxed">{data.skills.join(' • ')}</p>
                </div>
            )}
        </div>
    ),

    // 11. Modern Dark Template
    ({ data }) => (
        <div className="p-6 bg-gray-900 text-white h-full text-sm">
            <div className="mb-6 pb-4 border-b border-gray-700">
                <h1 className="text-3xl font-bold">{data.fullName}</h1>
                <p className="text-gray-400 mt-0.5 text-xs">{data.location}</p>
                <div className="flex gap-4 text-xs text-gray-400 mt-2">{data.email} | {data.phone}</div>
            </div>
            {data.summary && <div className="mb-6 text-gray-300 text-xs leading-relaxed">{data.summary}</div>}
            {data.experience.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-base font-bold text-white mb-3 pb-1 border-b border-gray-700">EXPERIENCE</h2>
                    {data.experience.map((exp, i) => (
                        <div key={i} className="mb-3">
                            <h3 className="font-bold text-white text-sm">{exp.position}</h3>
                            <p className="text-xs text-gray-400 mb-0.5">{exp.company} • {exp.duration}</p>
                            <p className="text-gray-300 text-xs leading-snug">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}
            {data.education.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-base font-bold text-white mb-3 pb-1 border-b border-gray-700">EDUCATION</h2>
                    {data.education.map((edu, i) => (
                        <div key={i} className="mb-2">
                            <h3 className="font-bold text-white text-sm">{edu.degree}</h3>
                            <p className="text-xs text-gray-400">{edu.school} • {edu.year}</p>
                        </div>
                    ))}
                </div>
            )}
            {data.skills.length > 0 && (
                <div>
                    <h2 className="text-base font-bold text-white mb-3 pb-1 border-b border-gray-700">SKILLS</h2>
                    <div className="flex flex-wrap gap-2">
                        {data.skills.map((skill, i) => (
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
                    <h1 className="text-3xl font-bold text-gray-900">{data.fullName}</h1>
                    <p className="text-gray-600 text-xs">{data.location}</p>
                    <div className="flex gap-3 text-xs text-gray-600 mt-1">{data.email} | {data.phone}</div>
                </div>
            </div>
            {data.summary && <div className="mb-6 pl-5 border-l-4 border-teal-400 text-gray-700 text-xs leading-relaxed">{data.summary}</div>}
            {data.experience.length > 0 && (
                <div className="mb-6">
                    <div className="flex gap-5">
                        <div className={`w-1 bg-linear-to-b ${color}`}></div>
                        <div className="flex-1">
                            <h2 className="text-base font-bold text-gray-900 mb-3">EXPERIENCE</h2>
                            {data.experience.map((exp, i) => (
                                <div key={i} className="mb-3">
                                    <h3 className="font-bold text-gray-900 text-sm">{exp.position}</h3>
                                    <p className="text-xs text-gray-600 mb-0.5">{exp.company} • {exp.duration}</p>
                                    <p className="text-gray-700 text-xs leading-snug">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
            {data.education.length > 0 && (
                <div className="mb-6">
                    <div className="flex gap-5">
                        <div className={`w-1 bg-linear-to-b ${color}`}></div>
                        <div className="flex-1">
                            <h2 className="text-base font-bold text-gray-900 mb-3">EDUCATION</h2>
                            {data.education.map((edu, i) => (
                                <div key={i} className="mb-2">
                                    <h3 className="font-bold text-gray-900 text-sm">{edu.degree}</h3>
                                    <p className="text-xs text-gray-600">{edu.school} • {edu.year}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
            {data.skills.length > 0 && (
                <div>
                    <div className="flex gap-5">
                        <div className={`w-1 bg-linear-to-b ${color}`}></div>
                        <div className="flex-1">
                            <h2 className="text-base font-bold text-gray-900 mb-3">SKILLS</h2>
                            <div className="flex flex-wrap gap-2">
                                {data.skills.map((skill, i) => (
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