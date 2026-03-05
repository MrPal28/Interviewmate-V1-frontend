
import { useState, useEffect } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "../layout/NavBar";
import Footer from "../layout/Footer";
import DancingRobot from "../components/DancingRobot";
import UserService from "../services/UserService";
import OAuthButtons from "../components/OAuthProviders";


const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        phoneNumber: "",
        role: "EMPLOYEE",
    });

    const [otp, setOtp] = useState("");
    const [signupStep, setSignupStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    // Forgot-password specific
    const [isForgotPassword, setIsForgotPassword] = useState(false);
    const [forgotStep, setForgotStep] = useState(1); // 1: enter email, 2: enter otp+newPassword
    const [forgotNewPassword, setForgotNewPassword] = useState("");
    const [forgotConfirmPassword, setForgotConfirmPassword] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        const hash = window.location.hash;
        if (!hash) return;

        // Clean URL immediately regardless of outcome
        window.history.replaceState(null, null, window.location.pathname);

        // Handle OAuth error
        if (hash.includes("error=USER_NOT_REGISTERED")) {
            setError("You must register first before using Google login.");
            setIsLogin(false);
            return;
        }

        // Handle token
        const tokenMatch = hash.match(/[#&]token=([^&]+)/);
        if (!tokenMatch) return;

        const token = tokenMatch[1];

        try {
            const payloadBase64 = token.split(".")[1];
            if (!payloadBase64) throw new Error("Malformed token");

            const payload = JSON.parse(atob(payloadBase64));
            if (!payload?.sub) throw new Error("Invalid token payload");

            localStorage.setItem("token", token);
            UserService.setAuthToken(token);
            localStorage.setItem(
                "user",
                JSON.stringify({
                    id: payload.userId ?? null,
                    email: payload.sub,
                    role: payload.role ?? null,
                })
            );

            navigate("/command-center", { replace: true });
        } catch (err) {
            console.error("OAuth token parsing failed:", err);
            setError("OAuth login failed. Please try again or use email/password.");
            localStorage.removeItem("token");
            localStorage.removeItem("user");
        }
    }, [navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleOtpChange = (e) => {
        setOtp(e.target.value);
    };

    const switchToLogin = () => {
        setIsLogin(true);
        setError("");
        setSuccessMessage("");
        setSignupStep(1);
        setOtp("");
        setIsForgotPassword(false);
        setForgotStep(1);
        setForgotNewPassword("");
        setForgotConfirmPassword("");
    };

    const switchToSignup = () => {
        setIsLogin(false);
        setError("");
        setSuccessMessage("");
        setSignupStep(1);
        setOtp("");
        setIsForgotPassword(false);
        setForgotStep(1);
    };

    const openForgotPassword = () => {
        setIsForgotPassword(true);
        setIsLogin(true);
        setForgotStep(1);
        setError("");
        setSuccessMessage("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccessMessage("");
        setLoading(true);

        try {
            // ---- Forgot-password flow ----
            if (isForgotPassword) {
                if (forgotStep === 1) {
                    if (!formData.email?.trim()) {
                        setError("Please enter your email to receive the OTP.");
                        return;
                    }
                    // call forgot-password endpoint
                    const resp = await UserService.forgotPassword({ email: formData.email });
                    // server should have returned 200 and message like "OTP has been sent to your email"
                    setForgotStep(2);
                    setSuccessMessage("OTP sent to your email. Enter it and set a new password.");
                    setError("");
                } else if (forgotStep === 2) {
                    if (!otp?.trim()) {
                        setError("Please enter the OTP sent to your email.");
                        return;
                    }
                    if (!forgotNewPassword?.trim() || !forgotConfirmPassword?.trim()) {
                        setError("Please enter and confirm the new password.");
                        return;
                    }
                    if (forgotNewPassword !== forgotConfirmPassword) {
                        setError("Passwords do not match.");
                        return;
                    }
                    const payload = {
                        email: formData.email,
                        otp: otp,
                        newPassword: forgotNewPassword,
                    };
                    const { success, message } = await UserService.resetPassword(payload);

                    // API returns true + 200 when reset is successful
                    if (success === true || success === "true") {
                        setSuccessMessage("Password reset successful. Redirecting...");
                        // As per your requirement: when reset returns true, send user to /command-center
                        navigate("/command-center");
                    } else {
                        setError(message || "Invalid OTP or unable to reset password. Please try again.");
                    }
                }

                return; // done with forgot flow
            }

            // ---- Normal login / signup flow (unchanged) ----
            if (isLogin) {
                const response = await UserService.login({
                    email: formData.email,
                    password: formData.password,
                });
                localStorage.setItem("token", response.token);
                localStorage.setItem(
                    "user",
                    JSON.stringify({
                        id: response.id,
                        email: response.email,
                        role: response.role,
                    })
                );
                UserService.setAuthToken(response.token);

                navigate("/command-center");
            } else {
                if (signupStep === 1) {
                    if (!formData.name?.trim() || !formData.email?.trim()) {
                        setError("Please fill name and email.");
                        return;
                    }
                    const resp = await UserService.getOtp({ email: formData.email });
                    setSignupStep(2);
                    setSuccessMessage("OTP sent to your email. Enter it to verify.");
                } else if (signupStep === 2) {
                    if (!otp?.trim()) {
                        setError("Please enter the OTP sent to your email.");
                        return;
                    }
                    const { success, message } = await UserService.verifyOtp({
                        email: formData.email,
                        otp: otp,
                    });
                    if (success === true || success === "true") {
                        setSignupStep(3);
                        setSuccessMessage("Email verified. Now provide phone number & password.");
                        setError("");
                    } else {
                        setError(message || "Invalid OTP. Please try again.");
                    }
                } else if (signupStep === 3) {
                    if (!formData.phoneNumber?.trim() || !formData.password?.trim()) {
                        setError("Please fill phone number and password.");
                        return;
                    }
                    const payload = {
                        name: formData.name,
                        email: formData.email,
                        password: formData.password,
                        phoneNumber: formData.phoneNumber,
                        role: formData.role,
                        educations: [],
                        companies: [],
                        yearsOfExperience: null,
                        skills: null,
                    };
                    const resp = await UserService.register(payload);
                    setSuccessMessage("Registration successful. Please log in.");
                    setFormData((prev) => ({ ...prev, password: "", phoneNumber: "" }));
                    setIsLogin(true);
                    setSignupStep(1);
                    setOtp("");
                    setFormData((prev) => ({ ...prev, email: resp.email || prev.email }));
                }
            }
        } catch (err) {
            const status = err?.response?.status;
            const serverMessage = err?.response?.data?.message || err?.message;

            if (isForgotPassword) {
                setError(serverMessage || "Something went wrong with password reset flow.");
            } else if (!isLogin) {
                if (status === 400) {
                    setError(serverMessage || "User already present. Please log in.");
                } else {
                    setError(serverMessage || "Something went wrong during signup.");
                }
            } else {
                if (status === 401) {
                    setError("Invalid email or password. Please register.");
                    setIsLogin(false);
                } else {
                    setError(serverMessage || "Login failed. Try again.");
                }
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar MainButtonText="Home" MainButtonRoute="/" />
            <div className="relative min-h-screen bg-linear-to-br from-blue-800/10 to-purple-800/10 flex items-center justify-center px-4 pt-22 overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full animate-pulse delay-700" />

                <div className="relative w-full max-w-6xl min-h-190 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] grid grid-cols-1 md:grid-cols-2">
                    <div
                        className={`p-8 md:p-6 flex flex-col justify-center transition-all duration-700 ease-in-out ${isLogin ? "order-1" : "md:order-2"
                            }`}
                    >
                        <div className="mb-10">
                            <h2 className="text-4xl font-extrabold text-white tracking-tight mb-3">
                                {isLogin ? (isForgotPassword ? "Reset Password" : "Welcome Back") : "Initialize Account"}
                            </h2>
                            <p className="text-slate-200 text-lg">
                                {isLogin
                                    ? isForgotPassword
                                        ? (forgotStep === 1
                                            ? "Enter your email to receive an OTP to reset password."
                                            : "Enter the OTP and choose a new password.")
                                        : "Enter your credentials to access the Future."
                                    : signupStep === 1
                                        ? "Enter name & email to verify your address."
                                        : signupStep === 2
                                            ? "Enter OTP sent to your email."
                                            : "Enter your phone number and choose a password."}
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* ------------ NAME (signup step 1) ------------ */}
                            {!isLogin && signupStep === 1 && (
                                <div className="group">
                                    <label className="block text-xs font-medium text-slate-400 uppercase tracking-widest mb-2 ml-1">
                                        Full name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Arindam Pal"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 rounded-2xl bg-white/5 text-white border border-white/10 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 placeholder:text-slate-600"
                                        required
                                    />
                                </div>
                            )}

                            {!isLogin && signupStep === 1 && (
                                <div className="group">
                                    <label className="block text-xs font-medium text-slate-400 uppercase tracking-widest mb-2 ml-1">
                                        Role
                                    </label>
                                    <select
                                        name="role"
                                        value={formData.role}
                                        onChange={handleChange}
                                        disabled={signupStep > 1}
                                        className="w-full px-5 py-4 rounded-2xl  bg-white/5 text-white border border-white/10 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300"
                                        required
                                    >
                                        <option className="text-black" value="EMPLOYEE">EMPLOYEE</option>
                                        <option className="text-black" value="STUDENT">STUDENT</option>
                                        <option className="text-black" value="HR">HR</option>
                                    </select>
                                </div>
                            )}

                            {/* ------------ EMAIL (login or signup step1) ------------ */}
                            <div className="group">
                                <label className="block text-xs font-medium text-slate-400 uppercase tracking-widest mb-2 ml-1">
                                    Email address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="name@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-5 py-4 rounded-2xl bg-white/5 text-white border border-white/10 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 placeholder:text-slate-600"
                                    required
                                />
                            </div>

                            {/* ------------ OTP (signup step 2 OR forgot-step 2) ------------ */}
                            {((!isLogin && signupStep === 2) || (isForgotPassword && forgotStep === 2)) && (
                                <div className="group">
                                    <label className="block text-xs font-medium text-slate-400 uppercase tracking-widest mb-2 ml-1">
                                        OTP
                                    </label>
                                    <input
                                        type="text"
                                        name="otp"
                                        placeholder="Enter OTP"
                                        value={otp}
                                        onChange={handleOtpChange}
                                        className="w-full px-5 py-4 rounded-2xl bg-white/5 text-white border border-white/10 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 placeholder:text-slate-600"
                                        required
                                    />
                                </div>
                            )}

                            {/* ------------ PHONE + PASSWORD (signup step 3) ------------ */}
                            {!isLogin && signupStep === 3 && (
                                <>
                                    <div className="group">
                                        <label className="block text-xs font-medium text-slate-400 uppercase tracking-widest mb-2 ml-1">
                                            Phone number
                                        </label>
                                        <input
                                            type="tel"
                                            name="phoneNumber"
                                            placeholder="9198xxxxxxx"
                                            value={formData.phoneNumber}
                                            onChange={handleChange}
                                            className="w-full px-5 py-4 rounded-2xl bg-white/5 text-white border border-white/10 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 placeholder:text-slate-600"
                                            required
                                        />
                                    </div>
                                </>
                            )}

                            {/* ------------ NEW PASSWORD (forgot step 2) ------------ */}
                            {isForgotPassword && forgotStep === 2 && (
                                <>
                                    <div className="group">
                                        <label className="block text-xs font-medium text-slate-400 uppercase tracking-widest mb-2 ml-1">
                                            New password
                                        </label>
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            name="newPassword"
                                            placeholder="••••••••"
                                            value={forgotNewPassword}
                                            onChange={(e) => setForgotNewPassword(e.target.value)}
                                            className="w-full px-5 py-4 rounded-2xl bg-white/5 text-white border border-white/10 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 placeholder:text-slate-600 pr-14"
                                            required
                                        />
                                    </div>
                                    <div className="group relative">
                                        <label className="block text-xs font-medium text-slate-400 uppercase tracking-widest mb-2 ml-1">
                                            Confirm password
                                        </label>
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            name="confirmPassword"
                                            placeholder="••••••••"
                                            value={forgotConfirmPassword}
                                            onChange={(e) => setForgotConfirmPassword(e.target.value)}
                                            className="w-full px-5 py-4 rounded-2xl bg-white/5 text-white border border-white/10 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 placeholder:text-slate-600 pr-14"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-5 bottom-4 text-slate-500 hover:text-white transition-colors"
                                        >
                                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                    </div>
                                </>
                            )}

                            {/* ------------ PASSWORD (login or signup step 3) ------------ */}
                            {(isLogin && !isForgotPassword) || (!isLogin && signupStep === 3) ? (
                                <div className="group relative">
                                    <div className="flex justify-between items-center mb-2 ml-1">
                                        <label className="block text-xs font-medium text-slate-400 uppercase tracking-widest">
                                            Password
                                        </label>
                                        {/* MOVED FORGOT PASSWORD BUTTON HERE */}
                                        {isLogin && !isForgotPassword && (
                                            <button
                                                type="button"
                                                onClick={openForgotPassword}
                                                className="text-slate-400 hover:text-white transition-colors text-xs font-medium"
                                            >
                                                Forgot password?
                                            </button>
                                        )}
                                    </div>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 rounded-2xl bg-white/5 text-white border border-white/10 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 placeholder:text-slate-600 pr-14"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-5 bottom-4 text-slate-500 hover:text-white transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            ) : null}

                            {/* ERROR / SUCCESS */}
                            {error && <p className="text-sm text-red-400">{error}</p>}
                            {successMessage && (
                                <p className="text-sm text-green-400">{successMessage}</p>
                            )}

                            {/* SUBMIT BUTTON LABELS: dynamic per mode/step */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 rounded-2xl bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold text-lg shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:-translate-y-1 transition-all duration-300 active:scale-95 disabled:opacity-60"
                            >
                                {loading
                                    ? isForgotPassword
                                        ? forgotStep === 1
                                            ? "Sending..."
                                            : "Verifying..."
                                        : isLogin
                                            ? "Authorizing..."
                                            : signupStep === 1
                                                ? "Sending..."
                                                : signupStep === 2
                                                    ? "Verifying..."
                                                    : "Creating..."
                                    : isForgotPassword
                                        ? forgotStep === 1
                                            ? "Send OTP"
                                            : "Reset Password"
                                        : isLogin
                                            ? "Authorize Access"
                                            : signupStep === 1
                                                ? "Send OTP"
                                                : signupStep === 2
                                                    ? "Verify OTP"
                                                    : "Create Identity"}
                            </button>
                            {/* OAuth Buttons Row */}
                            <OAuthButtons />
                        </form>

                        <div className="mt-4 text-center flex items-center justify-center gap-4">
                            {/* REMOVED THE FORGOT PASSWORD BUTTON FROM HERE */}

                            <button
                                onClick={() => {
                                    if (isLogin && isForgotPassword) {
                                        // cancel forgot flow
                                        setIsForgotPassword(false);
                                        setForgotStep(1);
                                        setOtp("");
                                        setForgotNewPassword("");
                                        setForgotConfirmPassword("");
                                        setError("");
                                        setSuccessMessage("");
                                    } else if (isLogin) {
                                        switchToSignup();
                                    } else switchToLogin();
                                }}
                                className="text-slate-400 hover:text-white transition-colors text-sm font-medium"
                            >
                                {isLogin ? (isForgotPassword ? "Back to Login" : "New here? ") : "Already registered? "}
                                <span className="text-blue-400 font-bold ml-1">
                                    {isLogin ? (isForgotPassword ? "Log In" : "Sign Up") : "Log In"}
                                </span>
                            </button>
                        </div>
                    </div>

                    <div
                        className={`hidden md:flex relative p-12 flex-col justify-between overflow-hidden transition-all duration-700 ${isLogin ? "md:order-2" : "md:order-1"
                            }`}
                    >
                        <div className="absolute inset-0 z-0 pt-6">
                            <DancingRobot />
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default Auth;