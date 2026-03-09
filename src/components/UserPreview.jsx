import { Camera, Mic, Video} from 'lucide-react';

function UserPreview({ videoRef, phase }) {
    return (
        <>
            <div className="w-1/2 bg-gray-900 rounded-3xl border border-gray-800 overflow-hidden relative shadow-2xl flex flex-col">
                <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-10 bg-linear-to-b from-black/60 to-transparent">
                    <div className="flex items-center gap-3 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                        <Video className="w-4 h-4 text-gray-300" />
                        <span className="text-sm font-medium">Camera Active</span>
                    </div>
                    {phase === 'recording' && (
                        <div className="flex items-center gap-2 bg-red-500/20 backdrop-blur-md px-4 py-2 rounded-full border border-red-500/30 text-red-400 animate-pulse">
                            <div className="w-2.5 h-2.5 bg-red-500 rounded-full" />
                            <span className="text-sm font-bold tracking-wide">REC</span>
                        </div>
                    )}
                </div>
                <video
                    ref={videoRef}
                    autoPlay
                    muted
                    playsInline
                    className="w-full h-full object-cover transform -scale-x-100"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10 bg-linear-to-t from-black/80 to-transparent flex justify-center gap-4">
                    <div className="p-3 rounded-full bg-gray-800/80 backdrop-blur border border-gray-700">
                        <Mic className="w-5 h-5 text-gray-300" />
                    </div>
                    <div className="p-3 rounded-full bg-gray-800/80 backdrop-blur border border-gray-700">
                        <Camera className="w-5 h-5 text-gray-300" />
                    </div>
                </div>
            </div>
        </>
    );
}

export default UserPreview;