import UserService from "./UserService";

const API_BASE_URL = "http://localhost/api/v1";
// const API_BASE_URL = "https://api.interviewmate.site/api/v1";
const allowedMime = ['application/pdf'];
const allowedExtensions = ['.doc', '.docx'];

function _hasAllowedExtension(filename = '') {
    const lower = filename.toLowerCase();
    return allowedExtensions.some(ext => lower.endsWith(ext));
}

function validateFile(file) {
    if (!file) {
        return { valid: false, error: 'No file selected' };
    }

    if (allowedMime.includes(file.type) || _hasAllowedExtension(file.name)) {
        return { valid: true };
    }

    return { valid: false, error: 'Please upload a PDF or DOC/DOCX file' };
}

async function analyzeFile(file, jobDescription) {
    if (!file) throw new Error('File is required');
    if (!jobDescription || !jobDescription.trim()) throw new Error('Job description is required');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('jobDescription', jobDescription);

    const token = UserService.getToken?.() || null;

    const response = await fetch(`${API_BASE_URL}/resume/analyze-file`, {
        method: 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        body: formData
    });

    if (!response.ok) {
        // try to get error text from server
        let message = 'Analysis failed';
        try {
            const errJson = await response.json();
            message = errJson.message || JSON.stringify(errJson);
        } catch {
            try { message = await response.text(); } catch { }
        }
        throw new Error(message || 'Analysis failed');
    }

    const data = await response.json();
    return data;
}

async function analyzeById(resumeId, jobDescription) {
    console.log('call by id');

    if (!resumeId) throw new Error("Resume ID is required");
    if (!jobDescription || !jobDescription.trim()) {
        throw new Error("Job description is required");
    }

    const bodyData = {
        resumeId: resumeId,
        jobDescription: jobDescription
    };

    const token = UserService.getToken?.() || null;

    const response = await fetch(`${API_BASE_URL}/resume/analyze-by-id`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` })
        },
        body: JSON.stringify(bodyData)
    });

    if (!response.ok) {
        let message = "Analysis failed";
        try {
            const errJson = await response.json();
            message = errJson.message || JSON.stringify(errJson);
        } catch {
            try { message = await response.text(); } catch {}
        }
        throw new Error(message || "Analysis failed");
    }

    const data = await response.json();
    return data;
}

async function saveResumeData(params) {
    const token = UserService.getToken() || null;

    const response = await fetch(`${API_BASE_URL}/resume/save`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` })
        },
        body: JSON.stringify(params)
    });

    if (!response.ok) {
        let message = "Failed to save";
        try {
            const errJson = await response.json();
            message = errJson.message || JSON.stringify(errJson);
        } catch {
            try { message = await response.text(); } catch {}
        }
        throw new Error(message || "Failed to save");
    }

    const data = await response.json();
    return data
}

async function getResume() {
    const token = UserService.getToken?.() || null;

    const response = await fetch(`${API_BASE_URL}/resume`, {
        method: "GET",
        headers: {
            ...(token && { Authorization: `Bearer ${token}` })
        }
    });

    if (!response.ok) {
        let message = "Failed to fetch resume";
        try {
            const errJson = await response.json();
            message = errJson.message || JSON.stringify(errJson);
        } catch {
            try { message = await response.text(); } catch {}
        }
        throw new Error(message || "Failed to fetch resume");
    }

    const data = await response.json();
    return data;
}

export default { validateFile, analyzeFile, saveResumeData, analyzeById, getResume };