
import { useState, useRef } from 'react';
import {
    Play, Square, Mic, Video, VideoOff, CheckCircle2,
    AlertCircle, Monitor, ShieldCheck, 
} from 'lucide-react';

function InterviewSystemCheck() {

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

    const startMonitoring = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 1280, height: 720 }, audio: true, });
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

    return (
        <div className="h-screen overflow-hidden pt-16 bg-neutral-950 flex items-center justify-center font-sans text-zinc-100">
            <div className="absolute top-[-10%] left-[-10%] w-100 h-100 bg-indigo-600/20 rounded-full blur-[100px]" style={{ willChange: "transform" }} />
            <div className="absolute bottom-[10%] right-[-10%] w-100 h-100 bg-cyan-600/10 rounded-full blur-[100px]" style={{ willChange: "transform" }} />
            <div className="absolute top-1/4 right-[-12%] w-100 h-100 bg-indigo-500/10 rounded-full blur-[130px]" style={{ willChange: "transform" }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-100 h-100 bg-purple-600/10 rounded-full blur-[140px]" style={{ willChange: "transform" }} />
            <div className="max-w-7xl w-full">
                {/* Header Section */}
                <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-emerald-500 mb-1">
                            <ShieldCheck className="w-5 h-5" />
                            <span className="text-xs font-bold uppercase tracking-widest">Security Protocol</span>
                        </div>
                        <h1 className="text-4xl font-extrabold tracking-tight text-white">System Readiness</h1>
                        <p className="text-zinc-400 text-lg">Calibrate your hardware for the upcoming session.</p>
                    </div>

                    <div className={`flex items-center gap-3 px-5 py-2.5 rounded-2xl border transition-all duration-500 ${isActive ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-zinc-900 border-zinc-800 text-zinc-500'}`}>
                        <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]' : 'bg-zinc-700'}`} />
                        <span className="text-sm font-bold tracking-wide uppercase">
                            {isActive ? 'Live Link Active' : 'System Standby'}
                        </span>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Left: Video Feed (Large) */}
                    <div className="lg:col-span-8 group relative">
                        <div className="absolute -inset-0.5 bg-linear-to-r from-emerald-500/20 to-cyan-500/20 rounded-4xl blur opacity-75 group-hover:opacity-100 transition duration-1000"></div>
                        <div className="relative h-125 rounded-[1.8rem] bg-zinc-950 border border-zinc-800 overflow-hidden shadow-2xl">
                            <video ref={videoRef} autoPlay playsInline className={`w-full h-full object-cover transition-opacity duration-700 ${cameraOn ? 'opacity-100' : 'opacity-0'}`} />

                            {/* Visual Overlays */}
                            <div className="absolute top-6 left-6 flex gap-2">
                                <div className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-lg border border-white/10 text-[10px] font-bold uppercase tracking-tighter">1080p Stream</div>
                                <div className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-lg border border-white/10 text-[10px] font-bold uppercase tracking-tighter text-emerald-400">Encrypted</div>
                            </div>

                            {!cameraOn && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900/40 backdrop-blur-sm">
                                    <div className="w-20 h-20 bg-zinc-800 rounded-3xl flex items-center justify-center mb-4 border border-zinc-700 shadow-xl">
                                        <VideoOff className="w-10 h-10 text-zinc-500" />
                                    </div>
                                    <p className="text-zinc-400 font-medium">Camera signal not detected</p>
                                </div>
                            )}

                            {/* Floating Bottom Control Bar */}
                            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 px-8 py-4 bg-zinc-900/80 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl transition-all">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-full ${cameraOn ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                                        <Video className="w-5 h-5" />
                                    </div>
                                    <span className="text-sm font-semibold">{cameraOn ? 'Video Active' : 'Video Muted'}</span>
                                </div>
                                <div className="w-px h-6 bg-zinc-700" />
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-full ${audioOn ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                                        <Mic className="w-5 h-5" />
                                    </div>
                                    <span className="text-sm font-semibold">{audioOn ? 'Audio Active' : 'Audio Muted'}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Sidebar Diagnostics */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                        {/* Audio Panel */}
                        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-4xl space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                                    <Monitor className="w-4 h-4" /> Audio Analytics
                                </h3>
                                {audioOn && <div className="flex gap-1"><span className="w-1 h-1 bg-emerald-500 rounded-full animate-ping"></span></div>}
                            </div>
                            <div className="h-24 bg-black/40 rounded-2xl border border-zinc-800/50 flex items-center justify-center relative overflow-hidden">
                                <canvas ref={canvasRef} width={280} height={80} className="w-full px-4" />
                                {!isActive && <span className="text-xs text-zinc-600 font-mono">WAITING_FOR_SIGNAL</span>}
                            </div>
                        </div>

                        {/* Checklist Panel */}
                        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-4xl flex-1 flex flex-col">
                            <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-6">Device Integrity</h3>
                            <div className="space-y-3 flex-1">
                                {[
                                    { label: 'Optical Sensor', active: cameraOn, icon: Video },
                                    { label: 'Audio Receiver', active: audioOn, icon: Mic },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-black/20 border border-zinc-800/50 transition-all hover:border-zinc-700">
                                        <div className="flex items-center gap-4">
                                            <div className={`p-2 rounded-lg ${item.active ? 'text-emerald-400' : 'text-zinc-600'}`}>
                                                <item.icon className="w-5 h-5" />
                                            </div>
                                            <span className={`text-sm font-medium ${item.active ? 'text-zinc-200' : 'text-zinc-500'}`}>{item.label}</span>
                                        </div>
                                        {item.active ? (
                                            <CheckCircle2 className="w-6 h-6 text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
                                        ) : (
                                            <div className="w-6 h-6 rounded-full border-2 border-zinc-800" />
                                        )}
                                    </div>
                                ))}
                            </div>

                            {/* Action Button */}
                            <div className="mt-8 space-y-4">
                                {!isActive ? (
                                    /* INITIALIZE BUTTON */
                                    <button onClick={startMonitoring} className="w-full group relative overflow-hidden bg-white text-black font-bold py-4 rounded-2xl transition-all active:scale-[0.98]">
                                        <div className="absolute inset-0 bg-linear-to-r from-emerald-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <span className="relative flex items-center justify-center gap-2 uppercase tracking-tighter text-sm">
                                            <Play className="w-4 h-4 fill-current" /> Initialize Devices
                                        </span>
                                    </button>
                                ) : (
                                    <>
                                        {/* STOP BUTTON */}
                                        <button onClick={stopMonitoring} className="w-full bg-zinc-800 hover:bg-red-500/10 hover:text-red-500 text-zinc-300 border border-zinc-700 hover:border-red-500/50 font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-tighter">
                                            <Square className="w-4 h-4 fill-current" /> Terminate Session
                                        </button>

                                        {/* GO BUTTON (ONLY WHEN READY) */}
                                        {systemReady && (
                                            <button onClick={() => console.log("Proceed to Interview")} className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-widest shadow-[0_0_30px_rgba(16,185,129,0.4)]">
                                                GO TO INTERVIEW
                                            </button>
                                        )}
                                    </>
                                )}

                                <div className="flex items-center gap-2 justify-center text-[10px] text-zinc-500 uppercase tracking-widest font-bold">
                                    <AlertCircle className="w-3 h-3" />
                                    Hardware permissions required
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default InterviewSystemCheck;