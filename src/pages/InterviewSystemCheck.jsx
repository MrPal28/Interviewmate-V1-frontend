
import { useState, useRef } from 'react';
import {
    Play, Square, Mic, Video, VideoOff, CheckCircle2,
    AlertCircle, Monitor, ShieldCheck,
} from 'lucide-react';
import Navbar from '../layout/NavBar';
import TermsCom from '../components/TermsCom'
import { useNavigate } from 'react-router-dom';

function InterviewSystemCheck() {
    const navigate = useNavigate();
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [isActive, setIsActive] = useState(false);
    const [cameraOn, setCameraOn] = useState(false);
    const [audioOn, setAudioOn] = useState(false);
    const audioContextRef = useRef(null);
    const analyserRef = useRef(null);
    const streamRef = useRef(null);
    const animationIdRef = useRef(null);
    const systemReady = isActive && cameraOn && audioOn;
    const [popup, setpopup] = useState(false);

    const startMonitoring = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 1920, height: 1080 }, audio: true, });
            streamRef.current = stream;

            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                setCameraOn(true);
            }

            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            audioContextRef.current = audioContext;

            const source = audioContext.createMediaStreamSource(stream);
            const analyser = audioContext.createAnalyser();
            analyser.fftSize = 64;
            analyser.smoothingTimeConstant = 0.8;

            source.connect(analyser);
            analyserRef.current = analyser;
            setAudioOn(true);
            setIsActive(true);
            drawAudioVisualizer();
        } catch (err) {
            console.error(err);
        }
    };

    const stopMonitoring = () => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach((track) => track.stop());
        }
        if (audioContextRef.current) {
            audioContextRef.current.close();
        }
        if (animationIdRef.current) {
            cancelAnimationFrame(animationIdRef.current);
        }
        setIsActive(false);
        setCameraOn(false);
        setAudioOn(false);
    };

    const drawAudioVisualizer = () => {
        if (!analyserRef.current || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const bufferLength = analyserRef.current.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);

        const draw = () => {

            animationIdRef.current = requestAnimationFrame(draw);
            analyserRef.current.getByteFrequencyData(dataArray);

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const barWidth = (canvas.width / bufferLength) * 0.7;
            let x = 0;

            for (let i = 0; i < bufferLength; i++) {

                const barHeight = (dataArray[i] / 255) * canvas.height;
                const gradient = ctx.createLinearGradient(0, canvas.height, 0, 0);

                gradient.addColorStop(0, '#10b981');
                gradient.addColorStop(1, '#06b6d4');

                ctx.fillStyle = gradient;
                const y = (canvas.height - barHeight) / 2;

                ctx.beginPath();
                if (ctx.roundRect) {
                    ctx.roundRect(x, y, barWidth, barHeight, 4);
                } else {
                    ctx.rect(x, y, barWidth, barHeight);
                }
                ctx.fill();

                x += barWidth + 4;
            }
        };

        draw();
    };

    if (popup){
        return (<><TermsCom/></>);
    }

    return (
    <div className="min-h-screen w-full flex flex-col items-center font-sans text-zinc-100 relative overflow-x-hidden">
        <Navbar MainButtonText='Back' MainButtonRoute='/interview-room' />
        
        {/* Background Blobs - Changed to fixed so they don't break layout on scroll */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-[-10%] left-[-10%] w-72 md:w-100 h-72 md:h-100 bg-indigo-600/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-[10%] right-[-5%] w-72 md:w-100 h-120 md:h-170 bg-cyan-600/10 rounded-full blur-[100px]" />
            <div className="absolute top-1/4 right-[-5%] w-60 md:w-100 h-100 md:h-135 bg-indigo-500/10 rounded-full blur-[130px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 md:w-md h-64 md:h-112 bg-purple-600/10 rounded-full blur-[140px]" />
        </div>

        {/* Main Wrapper */}
        <div className="max-w-8xl w-full relative pt-20 pb-6 px-4 md:px-6 z-10">
            
            {/* Header Section */}
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 text-emerald-500">
                        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">System Readiness</h1>
                        <ShieldCheck className="w-5 h-5" />
                        <span className="hidden xs:block text-[10px] font-bold uppercase tracking-[0.2em] opacity-80">Security Protocol</span>
                    </div>
                    <p className="text-zinc-400 text-sm md:text-base">Check your system for the upcoming session.</p>
                </div>

                <div className={`self-start sm:self-auto flex items-center gap-2.5 px-4 py-2 rounded-xl border transition-all duration-500 ${isActive ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-zinc-900 border-zinc-800 text-zinc-500'}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]' : 'bg-zinc-700'}`} />
                    <span className="text-xs font-bold tracking-wide uppercase">
                        {isActive ? 'Live Link Active' : 'System Standby'}
                    </span>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                
                {/* Left: Video Feed */}
                <div className="lg:col-span-8 group relative order-1">
                    <div className="absolute -inset-0.5 bg-linear-to-r from-emerald-500/20 to-cyan-500/20 rounded-3xl blur opacity-50 group-hover:opacity-100 transition duration-1000"></div>
                    <div className="relative aspect-video rounded-3xl bg-zinc-950 border border-zinc-800/50 overflow-hidden shadow-2xl">
                        <video ref={videoRef} autoPlay playsInline className={`w-full h-full object-cover transition-opacity duration-700 ${cameraOn ? 'opacity-100' : 'opacity-0'}`} />

                        {/* Visual Overlays */}
                        <div className="absolute top-3 md:top-4 left-3 md:left-4 flex gap-2">
                            <div className="px-2 py-0.5 bg-black/60 backdrop-blur-md rounded border border-white/5 text-[9px] font-bold uppercase tracking-tight">1080p Stream</div>
                            <div className="hidden xs:block px-2 py-0.5 bg-black/60 backdrop-blur-md rounded border border-white/5 text-[9px] font-bold uppercase tracking-tight text-emerald-400">Encrypted</div>
                        </div>

                        {!cameraOn && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900/60 backdrop-blur-sm">
                                <div className="w-12 h-12 md:w-16 md:h-16 bg-zinc-800/80 rounded-2xl flex items-center justify-center mb-3 border border-zinc-700 shadow-xl">
                                    <VideoOff className="w-6 h-6 md:w-8 md:h-8 text-zinc-500" />
                                </div>
                                <p className="text-zinc-400 text-xs md:text-sm font-medium">Camera signal not detected</p>
                            </div>
                        )}

                        {/* Floating Bottom Control Bar */}
                        <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 md:gap-5 px-4 md:px-6 py-2.5 md:py-3 bg-zinc-900/90 backdrop-blur-xl rounded-xl border border-white/10 shadow-2xl">
                            <div className="flex items-center gap-2 md:gap-2.5">
                                <div className={`p-1.5 rounded-lg ${cameraOn ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                                    <Video className="w-3.5 h-3.5 md:w-4 md:h-4" />
                                </div>
                                <span className="text-[10px] md:text-xs font-semibold whitespace-nowrap">{cameraOn ? 'Video Active' : 'Video Muted'}</span>
                            </div>
                            <div className="w-px h-4 bg-zinc-700" />
                            <div className="flex items-center gap-2 md:gap-2.5">
                                <div className={`p-1.5 rounded-lg ${audioOn ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                                    <Mic className="w-3.5 h-3.5 md:w-4 md:h-4" />
                                </div>
                                <span className="text-[10px] md:text-xs font-semibold whitespace-nowrap">{audioOn ? 'Audio Active' : 'Audio Muted'}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Sidebar Diagnostics */}
                <div className="lg:col-span-4 flex flex-col gap-6 order-2">
                    {/* Audio Panel */}
                    <div className="bg-zinc-900/40 border border-zinc-800/50 p-5 rounded-3xl space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                                <Monitor className="w-3.5 h-3.5" /> Audio Analytics
                            </h3>
                            {audioOn && <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>}
                        </div>
                        <div className="h-20 bg-black/40 rounded-xl border border-zinc-800/50 flex items-center justify-center relative overflow-hidden">
                            <canvas ref={canvasRef} width={300} height={60} className="w-full h-full" />
                        </div>
                    </div>

                    {/* Checklist Panel */}
                    <div className="bg-zinc-900/40 border border-zinc-800/50 p-5 rounded-3xl flex-1 flex flex-col min-h-75">
                        <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-4">Device Integrity</h3>
                        <div className="space-y-2 flex-1">
                            {[
                                { label: 'Optical Sensor', active: cameraOn, icon: Video },
                                { label: 'Audio Receiver', active: audioOn, icon: Mic },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-3.5 rounded-xl bg-black/20 border border-zinc-800/50">
                                    <div className="flex items-center gap-3">
                                        <div className={`p-1.5 rounded-lg ${item.active ? 'text-emerald-400' : 'text-zinc-600'}`}>
                                            <item.icon className="w-4 h-4" />
                                        </div>
                                        <span className={`text-xs font-medium ${item.active ? 'text-zinc-200' : 'text-zinc-500'}`}>{item.label}</span>
                                    </div>
                                    {item.active ? (
                                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                    ) : (
                                        <div className="w-4 h-4 rounded-full border border-zinc-800" />
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-8 space-y-3">
                            {!isActive ? (
                                <button onClick={startMonitoring} className="w-full group relative overflow-hidden bg-white text-black font-bold py-4 rounded-xl transition-all active:scale-[0.98]">
                                    <div className="absolute inset-0 bg-linear-to-r from-emerald-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <span className="relative flex items-center justify-center gap-2 uppercase tracking-tight text-xs">
                                        <Play className="w-3.5 h-3.5 fill-current" /> Initialize Devices
                                    </span>
                                </button>
                            ) : (
                                <>
                                    <button onClick={stopMonitoring} className="w-full bg-zinc-800 hover:bg-red-500/10 hover:text-red-500 text-zinc-300 border border-zinc-700 hover:border-red-500/50 font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-tight">
                                        <Square className="w-3 h-3 fill-current" /> Terminate Session
                                    </button>

                                    {systemReady && (
                                        <button onClick={() => { stopMonitoring(); setpopup(true); }} className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold py-4 rounded-xl transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                                            GO TO INTERVIEW
                                        </button>
                                    )}
                                </>
                            )}

                            <div className="flex items-center gap-2 justify-center text-[9px] text-zinc-600 uppercase tracking-widest font-bold pt-2">
                                <AlertCircle className="w-3 h-3" /> Permissions Required
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);
};

export default InterviewSystemCheck;