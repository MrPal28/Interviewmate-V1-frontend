const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const SUBMIT_ANSWER_URL = `${API_BASE_URL}/interviews/submit-answer`;

export const NEXT_SLOT_URL = `${API_BASE_URL}/interviews/next-slot`;

export const USER_REPORT = `${API_BASE_URL}/interviews/get-user-report`;

export { API_BASE_URL };