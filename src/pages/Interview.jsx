
import { submitAnswer } from "../services/InterviewService";
import { CheckCircle } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import QuestionView from '../components/QuestionView';
import UserPreview from '../components/UserPreview';
import FetchNextSlot from "../components/FetchNextSlot";
import axios from 'axios';

const CLOUDINARY_URL = import.meta.env.VITE_CLOUDINARY_URL;
const UPLOAD_PRESET = import.meta.env.VITE_UPLOAD_PRESET;

const Interview = () => {

  const navigate = useNavigate();
  const interviewData = JSON.parse(localStorage.getItem('interviewData'));
  const interviewConfig = JSON.parse(localStorage.getItem('interviewConfig'));
  const [questions, setQuestions] = useState(interviewData.questions);
  const [nextSlotStatus, setNextSlotStatus] = useState(false);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [phase, setPhase] = useState('reading');
  const [timeLeft, setTimeLeft] = useState(10);
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [fullscreenRequested, setFullscreenRequested] = useState(false);
  const fullscreenRequestedRef = useRef(false);
  const [malpracticeDetected, setMalpracticeDetected] = useState(false);
  const [malpracticeReason, setMalpracticeReason] = useState('');
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);
  const malpracticeHandledRef = useRef(false);

  useEffect(() => {
    const initCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing camera and microphone:", err);
        alert("Please allow camera and microphone access to proceed.");
      }
    };

    initCamera();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!interviewStarted) return;
    if (phase === 'finished' || phase === 'completed' || malpracticeDetected) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handlePhaseTransition();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [phase, currentQIndex, malpracticeDetected, interviewStarted]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        detectMalpractice('switched-tab-or-hidden');
      }
    };

    const handleWindowBlur = () => {
      if (phase === 'recording') {
        detectMalpractice('window-blur');
      }
    };

    const handleBeforeUnload = (e) => {
      detectMalpractice('attempted-close-or-reload');
    };

    const handlePageHide = () => {
      detectMalpractice('pagehide-or-navigate-away');
    };

    const handleFullscreenChange = () => {
      if (phase === 'recording' && !document.fullscreenElement) {
        detectMalpractice('exited-fullscreen-during-recording');
      }
    };

    const handleRightClick = (e) => {
      e.preventDefault();
      detectMalpractice('right-click-detected');
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('pagehide', handlePageHide);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('contextmenu', handleRightClick);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('pagehide', handlePageHide);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('contextmenu', handleRightClick);
    };
  }, [phase]);


  const uploadToCloudinary = async (fileToUpload) => {
    const fd = new FormData();
    fd.append('file', fileToUpload);
    fd.append('upload_preset', UPLOAD_PRESET);
    fd.append('resource_type', 'auto');

    try {
      const response = await axios.post(CLOUDINARY_URL, fd, {
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total) {
            const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          }
        }
      });

      const uploadedUrl = response.data?.secure_url || null;
      return uploadedUrl;
    } catch (err) {
      console.error('Upload failed:', err.response?.data || err.message);
      return null;
    }
  };


  const handlePhaseTransition = () => {
    if (phase === 'reading') {
      setPhase('recording');
      setTimeLeft(40);
      startRecording();
    } else if (phase === 'recording') {
      stopRecording();
      setPhase('finished');
    }
  };

  const requestFullscreenUserGesture = async () => {
    try {
      const el = containerRef.current || document.documentElement;
      if (el.requestFullscreen) {
        await el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        await el.webkitRequestFullscreen();
      } else if (el.msRequestFullscreen) {
        await el.msRequestFullscreen();
      }
    } catch (err) {
      console.warn('Fullscreen request failed or blocked by browser:', err);
    }
  };

  const startInterview = async () => {
    if (malpracticeDetected) return;
    if (!fullscreenRequestedRef.current) {
      fullscreenRequestedRef.current = true;
      setFullscreenRequested(true);
      try {
        await requestFullscreenUserGesture();
      } catch (e) {
        console.warn('Fullscreen blocked:', e);
      }
    }
    setInterviewStarted(true);
    setPhase('reading');
    setTimeLeft(10);
  };

  const exitFullscreenSafe = async () => {
    try {
      if (document.fullscreenElement) {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
          await document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
          await document.msExitFullscreen();
        }
      }
    } catch (err) {
      console.warn('Exit fullscreen failed:', err);
    }
  };


  const startRecording = () => {
    if (!streamRef.current) return;
    chunksRef.current = [];

    try {
      mediaRecorderRef.current = new MediaRecorder(streamRef.current);
    } catch (err) {
      console.error('MediaRecorder init failed:', err);
      return;
    }

    mediaRecorderRef.current.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };

    mediaRecorderRef.current.onstop = async () => {
      const currentQuestion = questions[currentQIndex];
      const currentSessionId = interviewData.sessionId;
      const totalCount = interviewData.totalQuestions;
      const blob = new Blob(chunksRef.current, { type: 'video/webm' });
      const CloudinaryVideoUrl = await uploadToCloudinary(blob);

      try {
        if (CloudinaryVideoUrl && currentQuestion) {
          const res = await submitAnswer({
            sessionId: currentSessionId,
            questionNo: currentQuestion.questionNo,
            question: currentQuestion.question,
            videoUrl: CloudinaryVideoUrl,
            totalNumberOfQuestion: totalCount
          });
          console.log("Answer submitted successfully:", res);
        }
      } catch (err) {
        console.error("Error submitting answer:", err);
      }
    };

    mediaRecorderRef.current.start();
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
      try {
        mediaRecorderRef.current.stop();
      } catch (e) {
      }
    }
  };

  const cleanupAndStopStream = () => {
    try {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
        try { mediaRecorderRef.current.stop(); } catch (e) { }
      }
    } catch (e) { }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => {
        try { track.stop(); } catch (e) { }
      });
      streamRef.current = null;
    }
    if (videoRef.current) {
      try { videoRef.current.srcObject = null; } catch (e) { }
    }
  };

  const detectMalpractice = (reason) => {
    if (malpracticeHandledRef.current) return;
    malpracticeHandledRef.current = true;
    console.warn('Malpractice detected:', reason);
    setMalpracticeReason(reason);
    setMalpracticeDetected(true);
    stopRecording();
    cleanupAndStopStream();
    setPhase('finished');
    setTimeout(() => {
      navigate('/');
    }, 5000);
  };

  const handleNextQuestion = async () => {
    if (malpracticeDetected) return;
    if (!fullscreenRequestedRef.current) {
      fullscreenRequestedRef.current = true;
      setFullscreenRequested(true);
      try {
        await requestFullscreenUserGesture();
      } catch (e) {
        console.warn('Fullscreen blocked:', e);
      }
    }

    const nextIndex = currentQIndex + 1;

    if (nextIndex < questions.length) {
      setCurrentQIndex(nextIndex);
      setPhase('reading');
      setTimeLeft(10);
    } else if (nextIndex < interviewData.totalQuestions) {
      setCurrentQIndex(nextIndex);
      setPhase('reading');
    } else {
      setCurrentQIndex(nextIndex);
      setPhase('completed');
    }
  };

  const maxTime = phase === 'reading' ? 10: 40;
  const progressPercentage = ((maxTime - timeLeft) / maxTime) * 100;


  const handleNextSlotFetched = (newQuestions, updatedRemaining) => {
    if (!newQuestions || !Array.isArray(newQuestions)) {
      console.error("Invalid questions received:", newQuestions);
      return;
    }

    const currentTotal = questions.length;
    const reIndexedQuestions = newQuestions.map((q, index) => ({
      ...q,
      questionNo: currentTotal + index + 1
    }));

    const allQuestions = [...questions, ...reIndexedQuestions];
    setQuestions(allQuestions);
    const updatedData = {
      ...interviewData,
      questions: allQuestions,
      remaining: updatedRemaining
    };
    localStorage.setItem('interviewData', JSON.stringify(updatedData));
    setPhase('reading');
    setTimeLeft(5);
  };

  if (currentQIndex == interviewData.totalQuestions) {
    return (

      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center font-sans">
        <div className="text-center space-y-8 p-12 bg-gray-900 rounded-3xl border border-gray-800 shadow-2xl max-w-lg">
          <div className="relative">
            {/* Subtle glow effect behind the icon */}
            <div className="absolute inset-0 bg-emerald-500/20 blur-3xl rounded-full"></div>
            <CheckCircle className="w-24 h-24 text-emerald-500 mx-auto relative z-10" />
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl font-bold tracking-tight text-white">
              Interview Complete
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed">
              Thank you for your time. All your answers have been recorded successfully and your session has ended.
            </p>
          </div>

          <div className="pt-4">
            <button
              onClick={() => { exitFullscreenSafe(); cleanupAndStopStream(); navigate('/'); }}
              className="w-full py-4 px-8 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] active:scale-95"
            >
              Return to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-gray-950 text-gray-100 flex p-6 gap-6 font-sans">
      <UserPreview videoRef={videoRef} phase={phase} />
      {currentQIndex < questions.length ? (
        <QuestionView
          questions={questions}
          currentQIndex={currentQIndex}
          timeLeft={timeLeft}
          phase={phase}
          progressPercentage={progressPercentage}
          interviewStarted={interviewStarted}
          malpracticeDetected={malpracticeDetected}
          malpracticeReason={malpracticeReason}
          startInterview={startInterview}
          handleNextQuestion={handleNextQuestion}
          totalQuestions={interviewData.totalQuestions}
        />
      ) : (
        <FetchNextSlot
          setNextSlotStatus={setNextSlotStatus}
          sessionId={interviewData.sessionId}
          remanning={interviewData.remaining}
          level={interviewConfig.level}
          onSuccess={handleNextSlotFetched}
        />
      )}
    </div>
  );
};

export default Interview;