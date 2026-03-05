
import axios from "axios";

// const API_BASE = "https://api.interviewmate.site/api/v1";
const API_BASE = "http://localhost/api/v1";
const TOKEN_KEY = "token";
const USER_KEY = "user";

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
};

const login = async (credentials) => {
  const resp = await api.post("/auth/login", credentials);
  return resp.data;
};

const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  setAuthToken(null);
};

const getOtp = async (payload) => {
  const resp = await api.post("/auth/getotp", payload);
  return resp.data;
};

const verifyOtp = async (payload) => {
  try {
    const resp = await api.post("/auth/verifyotp", payload);
    return {
      success: resp.data.success,
      message: resp.data.message,
      errorCode: resp.data.errorCode || null,
    };
  } catch (err) {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
      errorCode: "NETWORK_ERROR",
    };
  }
};

const register = async (payload) => {
  const resp = await api.post("/auth/register", payload);
  return resp.data;
};

const forgotPassword = async (payload) => {
  const resp = await api.post("/auth/forgot-password", payload);
  return resp.data;
};

const resetPassword = async (payload) => {
  try {
    const resp = await api.post("/auth/verifyotp", payload);
    return {
      success: resp.data.success,
      message: resp.data.message,
      errorCode: resp.data.errorCode || null,
    };
  } catch (err) {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
      errorCode: "NETWORK_ERROR",
    };
  }
};

const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

const getStoredUser = () => {
  const u = localStorage.getItem(USER_KEY);
  return u ? JSON.parse(u) : null;
};

const storeUser = (user) => {
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
};

const clearUser = () => {
  localStorage.removeItem(USER_KEY);
};


const getUserProfile = async () => {
  const token = getToken();

  if (!token) {
    throw new Error("No auth token found");
  }
  setAuthToken(token);
  const cachedUser = getStoredUser();

  if (cachedUser && cachedUser.skills && cachedUser.educations && cachedUser.companies) {
    console.log("Loading Profile from Local Storage");
    return cachedUser;
  }

  console.log("Fetching Profile from Backend");
  try {
    const resp = await api.get("/users/profile");
    const fullProfile = { ...cachedUser, ...resp.data };
    storeUser(fullProfile);
    return fullProfile;
  } catch (error) {
    console.error("Error fetching profile", error);
    throw error;
  }
};

const updateUser = async (payload) => {
  const token = getToken();
  if (!token) {
    throw new Error("No auth token found");
  }
  setAuthToken(token);

  try {
    const resp = await api.put("/users/update", payload);

    if (resp && resp.data) {
      storeUser(resp.data);
      localStorage.removeItem(USER_KEY);
      return resp.data;
    }

    return resp.data || null;
  } catch (error) {
    console.error("Error updating user profile", error);
    throw error;
  }
};

export default {
  api, login, logout, getOtp, verifyOtp, register, setAuthToken, getToken,
  getStoredUser, storeUser, clearUser, getUserProfile, forgotPassword, resetPassword,
  updateUser,
};