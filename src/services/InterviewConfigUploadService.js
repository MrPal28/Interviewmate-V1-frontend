import axios from "axios";
import { API_BASE_URL } from "../config/api";

const TOKEN_KEY = "token";

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

const setAuthToken = (token) => {
    if (token) {
        api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
        delete api.defaults.headers.common["Authorization"];
    }
};

const getToken = async () => {
    return localStorage.getItem(TOKEN_KEY);
};

export async function getInterviewQuestions(payload) {
    const token = await getToken();
    if (!token) {
        throw new Error("No auth token found");
    }
    setAuthToken(token);
    try {
        const resp = await api.post("/interviews/start-interview", payload);
        if (resp && resp.data) {
            return resp.data || null;
        }
    } catch (error) {
        console.log(`Gattin an error while faching the interview data:\n Error: ${error}`);
        throw error;
    }
}