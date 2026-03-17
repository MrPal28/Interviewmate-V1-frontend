
import { useState, useEffect } from 'react';
import { Mail, Phone, Briefcase, GraduationCap, Code2, User, Copy, CheckCircle2, Edit3, X, Plus, Trash2, Sparkles } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import Navbar from '../layout/NavBar';
import UserService from '../services/UserService';

function InputGroup({ label, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider ml-1">
        {label}
      </label>
      <input
        {...props}
        onChange={(e) => props.onChange(e.target.value)}
        className="bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all"
      />
    </div>
  );
}

const UserProfile = () => {
  const [copied, setCopied] = useState(false);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await UserService.getUserProfile();
        const formattedData = {
          ...data,
          companies: (data.companies || []).map(job => {
            const isCurrent = job.endYear === 'Present' || (typeof job.endYear === 'number' && job.endYear >= new Date().getFullYear());
            return {
              ...job,
              current: isCurrent,
            };
          }),
          educations: data.educations || [],
        };
        setUserData(formattedData);
      } catch (error) {
        console.error("Failed to load user profile", error);
        if (error.response && (error.response.status === 401 || error.response.status === 403)) {
          UserService.logout();
          navigate("/");
        }
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, [navigate]);

  const handleCopyId = () => {
    if (userData?.id) {
      navigator.clipboard.writeText(userData.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleLogout = () => {
    UserService.logout();
    navigate("/");
  };

  const handleStartEdit = () => {
    if (!userData) return;
    const mapped = {
      name: userData.name || "",
      phoneNo: userData.phoneNumber || userData.phoneNo || "",
      skills: userData.skills || "",
      yearsOfExperience: userData.yearsOfExperience || userData.years || 0,
      educations: (userData.educations || []).map(ed => ({
        collegeName: ed.collegeName || ed.college || "",
        degreeName: ed.degreeName || ed.degree || "",
        startYear: ed.startYear || "",
        endYear: ed.endYear || "",
      })),
      companies: (userData.companies || []).map(c => ({
        companyName: c.companyName || c.company || "",
        position: c.position || "",
        startYear: c.startYear || "",
        endYear: c.endYear || "",
      })),
    };
    setForm(mapped);
    setEditMode(true);
    setSaveMsg(null);
  };

  const handleCancelEdit = () => {
    setEditMode(false);
    setForm(null);
    setSaveMsg(null);
  };

  const handleFormChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleEducationChange = (index, key, value) => {
    setForm(prev => {
      const educations = prev.educations ? [...prev.educations] : [];
      educations[index] = { ...(educations[index] || {}), [key]: value };
      return { ...prev, educations };
    });
  };

  const handleAddEducation = () => {
    setForm(prev => {
      const educations = prev.educations ? [...prev.educations] : [];
      educations.push({ collegeName: "", degreeName: "", startYear: "", endYear: "" });
      return { ...prev, educations };
    });
  };

  const handleRemoveEducation = (index) => {
    setForm(prev => {
      const educations = prev.educations ? [...prev.educations] : [];
      educations.splice(index, 1);
      return { ...prev, educations };
    });
  };

  const handleWorkChange = (index, key, value) => {
    setForm(prev => {
      const companies = prev.companies ? [...prev.companies] : [];
      companies[index] = { ...(companies[index] || {}), [key]: value };
      if (key === 'current') {
        companies[index].endYear = value ? 'Present' : companies[index].endYear === 'Present' ? '' : companies[index].endYear;
      }
      return { ...prev, companies };
    });
  };

  const handleAddWork = () => {
    setForm(prev => {
      const companies = prev.companies ? [...prev.companies] : [];
      companies.push({ companyName: "", position: "", startYear: "", endYear: "", current: false, description: "" });
      return { ...prev, companies };
    });
  };

  const handleRemoveWork = (index) => {
    setForm(prev => {
      const companies = prev.companies ? [...prev.companies] : [];
      companies.splice(index, 1);
      return { ...prev, companies };
    });
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    setSaveMsg(null);
    const payload = {
      name: form.name,
      phoneNo: form.phoneNo,
      skills: form.skills,
      yearsOfExperience: Number(form.yearsOfExperience) || 0,
      educations: (form.educations || []).map(ed => ({
        collegeName: ed.collegeName,
        degreeName: ed.degreeName,
        startYear: Number(ed.startYear) || ed.startYear,
        endYear: Number(ed.endYear) || ed.endYear,
      })),
      companies: (form.companies || []).map(c => ({
        companyName: c.companyName,
        position: c.position,
        startYear: Number(c.startYear) || c.startYear,
        endYear: Number(c.endYear),
      })),
    };
    try {
      const updated = await UserService.updateUser(payload);
      const merged = {
        ...userData,
        name: updated.name || payload.name,
        phoneNumber: updated.phoneNo || payload.phoneNo,
        skills: updated.skills || payload.skills,
        yearsOfExperience: updated.yearsOfExperience || payload.yearsOfExperience,
        educations: updated.educations || payload.educations,
        companies: updated.companies || payload.companies,
      };
      setUserData(merged);
      setSaveMsg({ type: 'success', text: 'Profile updated successfully' });
      setTimeout(() => {
        setEditMode(false);
        setForm(null);
      }, 1000);
    } catch (err) {
      console.error("Update failed", err);
      setSaveMsg({ type: 'error', text: 'Failed to update profile. Try again.' });
    } finally {
      setSaving(false);
      setTimeout(() => setSaveMsg(null), 4000);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="w-8 h-8 border-t-2 border-emerald-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!userData) return null;
  const skillList = userData.skills ? userData.skills.split(',').filter(s => s.trim()) : [];

  return (
    <>
      <Navbar MainButtonText='Back' MainButtonRoute='/command-center' />
      <div className="min-h-screen text-zinc-200 font-sans pt-34 pb-5">
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-cyan-800/10 bg-size[20px_20px]"></div>
          <div className="absolute top-[-5%] left-[-5%] w-96 h-96 bg-violet-700/40 blur-[120px] rounded-full mix-blend-screen"></div>
        </div>

        <div className="max-w-7xl pt-8 mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <aside className="lg:col-span-4 space-y-4">
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-16 bg-linear-to-r from-emerald-900/30 to-zinc-900/0"></div>

                <div className="relative z-10 text-center lg:text-left">
                  <div className="w-16 h-16 rounded-xl bg-zinc-800 border-2 border-zinc-900 shadow-md flex items-center justify-center mb-3 mx-auto lg:mx-0">
                    <User size={30} className="text-zinc-500" />
                  </div>

                  <h1 className="text-lg font-bold text-white tracking-tight">{userData.name}</h1>
                  <div className="my-4 border-t border-zinc-800/50" />
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-zinc-400 group cursor-pointer hover:text-white" onClick={() => navigator.clipboard.writeText(userData.email)}>
                      <div className="p-1.5 bg-zinc-950 rounded-md text-zinc-500 border border-zinc-800">
                        <Mail size={14} />
                      </div>
                      <span className="truncate">{userData.email}</span>
                    </div>
                    {userData.phoneNumber && (
                      <div className="flex items-center gap-2 text-xs text-zinc-400">
                        <div className="p-1.5 bg-zinc-950 rounded-md text-zinc-500 border border-zinc-800">
                          <Phone size={14} />
                        </div>
                        <span>{userData.phoneNumber}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex flex-col gap-2">
                    {/* Primary Action: Edit Profile */}
                    <button
                      onClick={handleStartEdit}
                      className="group flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-800/60 py-2.5 text-sm font-semibold text-zinc-100 transition-all duration-200 hover:bg-zinc-800 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] active:scale-[0.98]"
                    >
                      <Edit3 size={16} className="transition-transform duration-200 group-hover:scale-110" />
                      Edit Profile
                    </button>

                    {/* Secondary Actions Row */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={handleCopyId}
                        className="group flex items-center justify-center gap-2 rounded-xl border border-zinc-800/60 bg-zinc-900/50 py-2.5 text-xs font-medium text-zinc-400 backdrop-blur-sm transition-all duration-200 hover:border-zinc-700 hover:bg-zinc-800 hover:text-zinc-200 active:scale-[0.98]"
                      >
                        {copied ? (
                          <CheckCircle2 size={14} className="text-emerald-400" />
                        ) : (
                          <Copy size={14} className="transition-transform duration-200 group-hover:scale-110" />
                        )}
                        {copied ? "Copied!" : "Copy ID"}
                      </button>

                      <button
                        onClick={handleLogout}
                        className="group flex items-center justify-center gap-2 rounded-xl border border-zinc-800/60 bg-zinc-900/50 py-2.5 text-xs font-medium text-zinc-400 backdrop-blur-sm transition-all duration-200 hover:border-rose-500/30 hover:bg-rose-500/10 hover:text-rose-400 active:scale-[0.98]"
                      >
                        {/* Optional: Add a Lucide <LogOut size={14} /> here if you have it! */}
                        Logout
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                  <Code2 size={14} className="text-emerald-500" /> Technical Skills
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {skillList.map((skill, i) => (
                    <span key={i} className="px-2 py-0.5 bg-zinc-950 border border-zinc-800 rounded text-[10px] text-zinc-400">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </aside>

            <main className="lg:col-span-8 space-y-14">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Experience</p>
                    <p className="text-xl font-bold text-white mt-0.5">{userData.yearsOfExperience} <span className="text-xs text-zinc-600 font-normal">Yrs</span></p>
                  </div>
                  <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg">
                    <Sparkles size={18} />
                  </div>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Status</p>
                    <p className="text-sm font-bold text-white mt-1 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span> Active
                    </p>
                  </div>
                  <div className="p-2 bg-zinc-800 text-zinc-500 rounded-lg">
                    <User size={18} />
                  </div>
                </div>
              </div>

              <section>
                <div className="flex items-center gap-2 mb-3">
                  <Briefcase size={14} className="text-emerald-500" />
                  <h2 className="text-sm font-bold text-white uppercase tracking-tight">Work History</h2>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl divide-y divide-zinc-800/50">
                  {userData.companies.map((job, idx) => (
                    <div key={idx} className="p-4 hover:bg-zinc-800/20 transition-colors">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-sm font-bold text-zinc-100">{job.position}</h3>
                          <p className="text-xs text-zinc-500 mt-0.5">{job.companyName}</p>
                        </div>
                        <span className="text-[10px] font-mono text-zinc-600 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800">
                          {job.startYear} - {job.current ? 'Present' : job.endYear}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <div className="flex items-center gap-2 mb-3">
                  <GraduationCap size={14} className="text-emerald-500" />
                  <h2 className="text-sm font-bold text-white uppercase tracking-tight">Education</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {userData.educations.map((edu, idx) => (
                    <div key={idx} className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
                      <h4 className="font-bold text-zinc-200 text-xs">{edu.degreeName}</h4>
                      <p className="text-zinc-500 text-[11px] mt-0.5">{edu.collegeName}</p>
                      <p className="text-[10px] text-zinc-600 mt-2 font-mono">{edu.startYear} — {edu.endYear}</p>
                    </div>
                  ))}
                </div>
              </section>

            </main>
          </div>
        </div>
      </div>
      {editMode && form && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity" onClick={handleCancelEdit} />

          <div className="relative w-full max-w-3xl bg-zinc-900 rounded-2xl border border-zinc-800 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
              <div>
                <h2 className="text-xl font-semibold text-white tracking-tight">Edit Profile</h2>
                <p className="text-sm text-zinc-500">Update your professional identity and history.</p>
              </div>
              <button onClick={handleCancelEdit} className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar">
              <form id="profile-form" onSubmit={handleUpdateSubmit} className="space-y-10">
                <section>
                  <div className="flex items-center gap-2 mb-6">
                    <div className="h-px flex-1 bg-zinc-800"></div>
                    <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-500/80">Identity</h3>
                    <div className="h-px flex-1 bg-zinc-800"></div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <InputGroup label="Full Name" placeholder="e.g. Alex Rivera" value={form.name} onChange={(val) => handleFormChange('name', val)} />
                    <InputGroup label="Phone Number" placeholder="+1..." value={form.phoneNo} onChange={(val) => handleFormChange('phoneNo', val)} />
                    <InputGroup label="Experience (Years)" type="number" placeholder="5" value={form.yearsOfExperience} onChange={(val) => handleFormChange('yearsOfExperience', val)} />
                    <div className="md:col-span-2">
                      <InputGroup label="Skills" placeholder="React, Node.js, Figma (comma separated)" value={form.skills} onChange={(val) => handleFormChange('skills', val)} />
                    </div>
                  </div>
                </section>

                <section>
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500">Work History</h3>
                    <button
                      type="button"
                      onClick={handleAddWork}
                      className="text-xs font-medium text-emerald-500 hover:text-emerald-400 flex items-center gap-1.5 transition-colors bg-emerald-500/5 px-3 py-1.5 rounded-full border border-emerald-500/20"
                    >
                      <Plus size={14} /> Add Job
                    </button>
                  </div>

                  <div className="space-y-4">
                    {form.companies.map((c, idx) => (
                      <div key={idx} className="group relative bg-zinc-950/50 border border-zinc-800 p-5 rounded-xl transition-all hover:border-zinc-700">
                        <button
                          type="button"
                          onClick={() => handleRemoveWork(idx)}
                          className="absolute -top-2 -right-2 p-1.5 bg-zinc-900 border border-zinc-800 text-zinc-500 hover:text-rose-500 rounded-lg opacity-0 group-hover:opacity-100 transition-all shadow-xl"
                        >
                          <Trash2 size={14} />
                        </button>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-medium text-zinc-500 ml-1">Company</label>
                            <input value={c.companyName} onChange={(e) => handleWorkChange(idx, 'companyName', e.target.value)} className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:ring-1 focus:ring-emerald-500 outline-none transition-all" />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-medium text-zinc-500 ml-1">Position</label>
                            <input value={c.position} onChange={(e) => handleWorkChange(idx, 'position', e.target.value)} className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:ring-1 focus:ring-emerald-500 outline-none transition-all" />
                          </div>
                        </div>

                        <div className="flex items-center gap-3 mt-4">
                          <input value={c.startYear} onChange={(e) => handleWorkChange(idx, 'startYear', e.target.value)} placeholder="Start Year" className="w-24 bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-center text-white outline-none focus:border-zinc-600" />
                          <span className="text-zinc-600">—</span>
                          <input value={c.endYear} onChange={(e) => handleWorkChange(idx, 'endYear', e.target.value)} disabled={c.current} placeholder="Present" className="w-24 bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-center text-white outline-none focus:border-zinc-600 disabled:opacity-50" />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500">Education</h3>
                    <button
                      type="button"
                      onClick={handleAddEducation}
                      className="text-xs font-medium text-emerald-500 hover:text-emerald-400 flex items-center gap-1.5 transition-colors bg-emerald-500/5 px-3 py-1.5 rounded-full border border-emerald-500/20"
                    >
                      <Plus size={14} /> Add School
                    </button>
                  </div>

                  <div className="space-y-4">
                    {form.educations.map((ed, idx) => (
                      <div key={idx} className="group relative bg-zinc-950/50 border border-zinc-800 p-5 rounded-xl transition-all hover:border-zinc-700">
                        <button
                          type="button"
                          onClick={() => handleRemoveEducation(idx)}
                          className="absolute -top-2 -right-2 p-1.5 bg-zinc-900 border border-zinc-800 text-zinc-500 hover:text-rose-500 rounded-lg opacity-0 group-hover:opacity-100 transition-all shadow-xl z-10"
                        >
                          <Trash2 size={14} />
                        </button>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-medium text-zinc-500 ml-1 uppercase">Institution</label>
                            <input
                              value={ed.collegeName}
                              onChange={(e) => handleEducationChange(idx, 'collegeName', e.target.value)}
                              placeholder="e.g. Stanford University"
                              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-medium text-zinc-500 ml-1 uppercase">Degree / Field of Study</label>
                            <input
                              value={ed.degreeName}
                              onChange={(e) => handleEducationChange(idx, 'degreeName', e.target.value)}
                              placeholder="e.g. B.S. Computer Science"
                              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                            />
                          </div>
                        </div>

                        <div className="flex items-center gap-3 mt-4">
                          <div className="flex flex-col gap-1">
                            <label className="text-[10px] font-medium text-zinc-500 ml-1">Start Year</label>
                            <input
                              value={ed.startYear}
                              onChange={(e) => handleEducationChange(idx, 'startYear', e.target.value)}
                              placeholder="2018"
                              className="w-24 bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-center text-white outline-none focus:border-zinc-600"
                            />
                          </div>
                          <span className="text-zinc-600 mt-4">—</span>
                          <div className="flex flex-col gap-1">
                            <label className="text-[10px] font-medium text-zinc-500 ml-1">End Year</label>
                            <input
                              value={ed.endYear}
                              onChange={(e) => handleEducationChange(idx, 'endYear', e.target.value)}
                              placeholder="2022"
                              className="w-24 bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-center text-white outline-none focus:border-zinc-600"
                            />
                          </div>
                        </div>
                      </div>
                    ))}

                    {form.educations.length === 0 && (
                      <div className="text-center py-8 border-2 border-dashed border-zinc-800 rounded-xl">
                        <p className="text-zinc-500 text-xs">No education history added yet.</p>
                      </div>
                    )}
                  </div>
                </section>

              </form>
            </div>

            <div className="p-6 border-t border-zinc-800 bg-zinc-900 flex justify-between items-center">
              <div className="flex items-center gap-2">
                {saveMsg && (
                  <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${saveMsg.type === 'success' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                    <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${saveMsg.type === 'success' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                    {saveMsg.text}
                  </div>
                )}
              </div>
              <div className="flex gap-4">
                <button onClick={handleCancelEdit} className="px-5 py-2.5 text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                  Cancel
                </button>
                <button
                  type="submit"
                  form="profile-form"
                  disabled={saving}
                  className="px-8 py-2.5 bg-emerald-500 hover:bg-emerald-400 disabled:bg-zinc-700 text-black text-sm font-bold rounded-xl transition-all transform active:scale-[0.98] shadow-[0_0_20px_rgba(16,185,129,0.2)] flex items-center gap-3"
                >
                  {saving ? <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" /> : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default UserProfile;