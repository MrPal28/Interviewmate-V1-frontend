
import { useState, useEffect } from 'react';
import {
  Mail, Phone, Briefcase, GraduationCap, Code2, User,
  Copy, CheckCircle2, Edit3, X, Save,
  Plus, Trash2, Sparkles, Calendar, MapPin
} from 'lucide-react';
import { useNavigate } from "react-router-dom";
import Navbar from '../layout/NavBar';
import UserService from '../services/UserService';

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
      currentCompany: userData.currentCompany || (userData.companies && userData.companies[0]?.companyName) || "",
      position: userData.position || (userData.companies && userData.companies[0]?.position) || "",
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
        endYear: c.endYear === 'Present' ? 'Present' : c.endYear || "",
        current: c.current || false,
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
      currentCompany: form.currentCompany,
      position: form.position,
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
        endYear: (c.current || c.endYear === 'Present') ? 'Present' : (Number(c.endYear) || c.endYear),
      })),
    };
    try {
      const updated = await UserService.updateUser(payload);
      const merged = {
        ...userData,
        name: updated.name || payload.name,
        phoneNumber: updated.phoneNo || payload.phoneNo,
        skills: updated.skills || payload.skills,
        currentCompany: updated.currentCompany || payload.currentCompany,
        position: updated.position || payload.position,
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
      <div className="min-h-screen text-zinc-200 font-sans pt-34">
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-cyan-900/10 bg-size[24px_24px]"></div>
          <div className="absolute top-[-10%] left-[-10%] w-125 h-125 bg-violet-600/20 blur-[100px] rounded-full mix-blend-screen"></div>
          <div className="absolute bottom-[10%] right-[-5%] w-100 h-100 bg-teal-600/10 blur-[100px] rounded-full mix-blend-screen"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <aside className="lg:col-span-4 space-y-6">
              {/* Profile Card */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-24 bg-linear-to-r from-emerald-900/50 to-zinc-900/0"></div>

                <div className="relative z-10">
                  {/* Avatar */}
                  <div className="w-24 h-24 rounded-2xl bg-zinc-800 border-4 border-zinc-900 shadow-lg flex items-center justify-center mb-4">
                    <User size={40} className="text-zinc-500" />
                  </div>

                  {/* Name & Role */}
                  <h1 className="text-2xl font-bold text-white tracking-tight">{userData.name}</h1>
                  <p className="text-emerald-500 font-medium mb-1">{userData.position}</p>
                  <p className="text-sm text-zinc-500">at {userData.currentCompany}</p>

                  <div className="my-6 border-t border-zinc-800" />

                  {/* Contact Details */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm text-zinc-400 group cursor-pointer hover:text-white transition-colors" onClick={() => navigator.clipboard.writeText(userData.email)}>
                      <div className="p-2 bg-zinc-950 rounded-lg text-zinc-500 group-hover:text-emerald-400 border border-zinc-800 group-hover:border-emerald-500/30 transition-all">
                        <Mail size={16} />
                      </div>
                      <span className="truncate">{userData.email}</span>
                    </div>
                    {userData.phoneNumber && (
                      <div className="flex items-center gap-3 text-sm text-zinc-400 group">
                        <div className="p-2 bg-zinc-950 rounded-lg text-zinc-500 group-hover:text-emerald-400 border border-zinc-800 group-hover:border-emerald-500/30 transition-all">
                          <Phone size={16} />
                        </div>
                        <span>{userData.phoneNumber}</span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="mt-8 grid grid-cols-2 gap-3">
                    <button onClick={handleStartEdit} className="col-span-2 flex items-center justify-center gap-2 py-2.5 bg-white/50 text-zinc-950 hover:bg-zinc-200 rounded-xl text-sm font-bold transition-colors">
                      <Edit3 size={16} /> Edit Profile
                    </button>
                    <button onClick={handleCopyId} className="flex items-center justify-center gap-2 py-2.5 bg-zinc-950 border border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-xl text-sm font-medium transition-colors">
                      {copied ? <CheckCircle2 size={16} className="text-emerald-500" /> : <Copy size={16} />}
                      {copied ? "Copied" : "ID"}
                    </button>
                    <button onClick={handleLogout} className="flex items-center justify-center gap-2 py-2.5 bg-zinc-950 border border-zinc-800 hover:border-rose-900/50 hover:bg-rose-950/20 text-rose-500 rounded-xl text-sm font-medium transition-colors">
                      Logout
                    </button>
                  </div>
                </div>
              </div>

              {/* Skills Card */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                <h3 className="text-sm font-bold text-zinc-100 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Code2 size={16} className="text-emerald-500" /> Technical Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillList.length > 0 ? skillList.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-zinc-950 border border-zinc-800 rounded text-xs text-zinc-400 hover:border-emerald-500/50 hover:text-emerald-400 transition-colors">
                      {skill}
                    </span>
                  )) : <span className="text-zinc-600 text-sm">No skills added.</span>}
                </div>
              </div>
            </aside>

            <main className="lg:col-span-8 space-y-6">
              {/* Stats Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl flex items-center justify-between">
                  <div>
                    <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Experience</p>
                    <p className="text-3xl font-bold text-white mt-1">{userData.yearsOfExperience} <span className="text-sm text-zinc-600 font-medium">Years</span></p>
                  </div>
                  <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl">
                    <Sparkles size={24} />
                  </div>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl flex items-center justify-between">
                  <div>
                    <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Role Status</p>
                    <p className="text-xl font-bold text-white mt-1 flex items-center gap-2">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                      Active
                    </p>
                  </div>
                  <div className="p-3 bg-zinc-800 text-zinc-400 rounded-xl">
                    <User size={24} />
                  </div>
                </div>
              </div>

              {/* Work Experience */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg text-emerald-500">
                    <Briefcase size={18} />
                  </div>
                  <h2 className="text-lg font-bold text-white">Work History</h2>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden divide-y divide-zinc-800/50">
                  {userData.companies.length > 0 ? userData.companies.map((job, idx) => (
                    <div key={idx} className="p-6 hover:bg-zinc-800/30 transition-colors group">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div>
                          <h3 className="text-base font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                            {job.position}
                          </h3>
                          <p className="text-sm text-zinc-400 font-medium mt-1">{job.companyName}</p>
                        </div>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-zinc-950 border border-zinc-800 text-zinc-500 whitespace-nowrap">
                          {job.startYear} - {job.endYear === 'Present' && job.current ? 'Present' : job.endYear}
                        </span>
                      </div>
                      <div className="mt-3 flex items-center gap-2">
                        {job.current && <span className="text-[10px] uppercase font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded">Current Role</span>}
                      </div>
                    </div>
                  )) : (
                    <div className="p-8 text-center text-zinc-600">No work history available.</div>
                  )}
                </div>
              </div>

              {/* Education */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg text-emerald-500">
                    <GraduationCap size={18} />
                  </div>
                  <h2 className="text-lg font-bold text-white">Education</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {userData.educations.length > 0 ? userData.educations.map((edu, idx) => (
                    <div key={idx} className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl hover:border-zinc-700 transition-colors">
                      <h4 className="font-bold text-zinc-200 text-sm">{edu.degreeName}</h4>
                      <p className="text-zinc-500 text-xs mt-1">{edu.collegeName}</p>
                      <p className="text-xs text-zinc-600 mt-3 font-mono">{edu.startYear} - {edu.endYear}</p>
                    </div>
                  )) : (
                    <div className="p-4 text-zinc-600 italic text-sm">No education listed.</div>
                  )}
                </div>
              </div>

            </main>
          </div>
        </div>
      </div>

      {editMode && form && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-xs" onClick={handleCancelEdit} />

          <div className="relative w-full max-w-3xl bg-zinc-900 rounded-xl border border-zinc-800 shadow-2xl flex flex-col max-h-[80vh]">
            <div className="flex items-center justify-between p-5 border-b border-zinc-800">
              <h2 className="text-lg font-bold text-white">Edit Profile</h2>
              <button onClick={handleCancelEdit} className="text-zinc-500 hover:text-white"><X size={20} /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
              <form id="profile-form" onSubmit={handleUpdateSubmit} className="space-y-8">
                {/* Basic Info */}
                <div>
                  <h3 className="text-xs font-bold uppercase text-zinc-500 mb-4">Identity</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input value={form.name} onChange={(e) => handleFormChange('name', e.target.value)} placeholder="Full Name" className="bg-zinc-950 border border-zinc-800 rounded px-3 py-2 text-sm text-white focus:border-emerald-500 outline-none" />
                    <input value={form.phoneNo} onChange={(e) => handleFormChange('phoneNo', e.target.value)} placeholder="Phone" className="bg-zinc-950 border border-zinc-800 rounded px-3 py-2 text-sm text-white focus:border-emerald-500 outline-none" />
                    <input value={form.skills} onChange={(e) => handleFormChange('skills', e.target.value)} placeholder="Skills (comma separated)" className="bg-zinc-950 border border-zinc-800 rounded px-3 py-2 text-sm text-white focus:border-emerald-500 outline-none md:col-span-2" />
                    <input type="number" value={form.yearsOfExperience} onChange={(e) => handleFormChange('yearsOfExperience', e.target.value)} placeholder="Years of Experience" className="bg-zinc-950 border border-zinc-800 rounded px-3 py-2 text-sm text-white focus:border-emerald-500 outline-none" />
                  </div>
                </div>

                {/* Work */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xs font-bold uppercase text-zinc-500">Work History</h3>
                    <button type="button" onClick={handleAddWork} className="text-xs text-emerald-500 hover:underline flex items-center gap-1"><Plus size={14} /> Add Job</button>
                  </div>
                  <div className="space-y-3">
                    {form.companies.map((c, idx) => (
                      <div key={idx} className="bg-zinc-950 border border-zinc-800 p-3 rounded flex flex-col gap-3 relative">
                        <button type="button" onClick={() => handleRemoveWork(idx)} className="absolute top-2 right-2 text-zinc-600 hover:text-rose-500"><Trash2 size={14} /></button>
                        <div className="grid grid-cols-2 gap-3 pr-6">
                          <input value={c.companyName} onChange={(e) => handleWorkChange(idx, 'companyName', e.target.value)} placeholder="Company" className="bg-zinc-900 border-none rounded px-2 py-1 text-sm text-white outline-none" />
                          <input value={c.position} onChange={(e) => handleWorkChange(idx, 'position', e.target.value)} placeholder="Position" className="bg-zinc-900 border-none rounded px-2 py-1 text-sm text-white outline-none" />
                        </div>
                        <div className="flex items-center gap-3">
                          <input value={c.startYear} onChange={(e) => handleWorkChange(idx, 'startYear', e.target.value)} placeholder="Start" className="w-16 bg-zinc-900 rounded px-2 py-1 text-xs text-center outline-none" />
                          <span className="text-zinc-600">-</span>
                          <input value={c.endYear} onChange={(e) => handleWorkChange(idx, 'endYear', e.target.value)} disabled={c.current} placeholder="End" className="w-16 bg-zinc-900 rounded px-2 py-1 text-xs text-center outline-none" />
                          <label className="flex items-center gap-2 text-xs text-zinc-400 cursor-pointer ml-auto">
                            <input type="checkbox" checked={!!c.current} onChange={(e) => handleWorkChange(idx, 'current', e.target.checked)} className="rounded bg-zinc-800 border-zinc-700 text-emerald-500" /> Current
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Education */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xs font-bold uppercase text-zinc-500">Education</h3>
                    <button type="button" onClick={handleAddEducation} className="text-xs text-emerald-500 hover:underline flex items-center gap-1"><Plus size={14} /> Add School</button>
                  </div>
                  <div className="space-y-3">
                    {form.educations.map((ed, idx) => (
                      <div key={idx} className="bg-zinc-950 border border-zinc-800 p-3 rounded flex items-center gap-3 relative">
                        <div className="grid grid-cols-2 gap-2 flex-1">
                          <input value={ed.collegeName} onChange={(e) => handleEducationChange(idx, 'collegeName', e.target.value)} placeholder="College" className="bg-zinc-900 rounded px-2 py-1 text-sm text-white outline-none" />
                          <input value={ed.degreeName} onChange={(e) => handleEducationChange(idx, 'degreeName', e.target.value)} placeholder="Degree" className="bg-zinc-900 rounded px-2 py-1 text-sm text-white outline-none" />
                          <div className="flex gap-2">
                            <input value={ed.startYear} onChange={(e) => handleEducationChange(idx, 'startYear', e.target.value)} placeholder="Start" className="w-16 bg-zinc-900 rounded px-2 py-1 text-xs text-center outline-none" />
                            <input value={ed.endYear} onChange={(e) => handleEducationChange(idx, 'endYear', e.target.value)} placeholder="End" className="w-16 bg-zinc-900 rounded px-2 py-1 text-xs text-center outline-none" />
                          </div>
                        </div>
                        <button type="button" onClick={() => handleRemoveEducation(idx)} className="text-zinc-600 hover:text-rose-500"><Trash2 size={16} /></button>
                      </div>
                    ))}
                  </div>
                </div>

              </form>
            </div>

            <div className="p-5 border-t border-zinc-800 bg-zinc-900 flex justify-between items-center rounded-b-xl">
              <span className={`${saveMsg?.type === 'success' ? 'text-emerald-500' : 'text-rose-500'} text-sm`}>{saveMsg?.text}</span>
              <div className="flex gap-3">
                <button onClick={handleCancelEdit} className="px-4 py-2 text-sm text-zinc-400 hover:text-white">Cancel</button>
                <button type="submit" form="profile-form" disabled={saving} className="px-6 py-2 bg-white text-black hover:bg-zinc-200 text-sm font-bold rounded-lg transition-colors flex items-center gap-2">
                  {saving && <div className="w-3 h-3 border-2 border-black/30 border-t-black rounded-full animate-spin" />}
                  Save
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