
import { Routes, Route } from "react-router-dom";
import Page404 from "../components/404Page";
import Hero from "../pages/HomePage";
import Auth from "../pages/Auth";
import CommandCenter from "../pages/CommandCenter";
import Interview from "../pages/Interview";
import ResumeBuilder from "../pages/ResumeBuilder";
import ModernCodingIDE from "../pages/CodeEditor";
import UserProfile from "../pages/UserProfile";
import ProtectedRoute from "./ProtectedRoute";
import CodingProblemList from "../pages/CodingProblemList";
import ResumeAnalyzer from "../pages/ResumeAnalyzer";
import InterviewSystemCheck from "../pages/InterviewSystemCheck";
import InterviewConfiguration from "../pages/InterviewConfiguration";

function RouteManager() {
    return (
        <>
            <Routes>
                <Route path="/" element={<Hero />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/command-center" element={<ProtectedRoute><CommandCenter /></ProtectedRoute>} />
                <Route path="/resume-builder" element={<ProtectedRoute><ResumeBuilder /></ProtectedRoute>} />
                <Route path="/resume-analyzer" element={<ProtectedRoute><ResumeAnalyzer /></ProtectedRoute>} />
                <Route path="/coding-problem-list" element={<ProtectedRoute><CodingProblemList /></ProtectedRoute>} />
                <Route path="/coding/:id" element={<ProtectedRoute><ModernCodingIDE /></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
                <Route path="/interview-system-check" element={<ProtectedRoute><InterviewSystemCheck /></ProtectedRoute>} />
                <Route path="/interview-Configuration" element={<ProtectedRoute><InterviewConfiguration /></ProtectedRoute>} />
                <Route path="/interview" element={<ProtectedRoute><Interview /></ProtectedRoute>} />
                <Route path="*" element={<Page404 />} />
            </Routes>
        </>
    );
};

export default RouteManager;