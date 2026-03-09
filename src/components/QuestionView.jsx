// import { Camera, Mic, Clock, Video, ChevronRight, CheckCircle } from 'lucide-react';

// function QuestionView({ questions, currentQIndex, phase, timeLeft, progressPercentage, interviewStarted, malpracticeDetected, malpracticeReason, startInterview, handleNextQuestion }) {

//     return (
//         <div className="w-1/2 flex flex-col justify-center px-12 py-8 bg-gray-900 rounded-3xl border border-gray-800 shadow-2xl relative">
//             <div className="absolute top-10 left-12">
//                 <span className="text-sm font-semibold tracking-wider text-indigo-400 uppercase">
//                     Question {questions[currentQIndex].questionNo} of {questions.length}
//                 </span>
//             </div>
//             <div className="space-y-10">
//                 {malpracticeDetected ? (
//                     <div className="rounded-lg p-6 bg-red-900/40 border border-red-700">
//                         <h2 className="text-3xl font-semibold leading-tight text-red-300 tracking-tight">
//                             Malpractice detected
//                         </h2>
//                         <p className="mt-2 text-sm text-red-200/90">
//                             Reason: {malpracticeReason || 'policy violation detected'}.
//                         </p>
//                         <p className="mt-4 text-sm text-red-100/80">
//                             Session will be terminated and you will be redirected.
//                         </p>
//                     </div>
//                 ) : (
//                     <h2 className="text-2xl font-semibold leading-tight text-white tracking-tight">
//                         {questions[currentQIndex].question}
//                     </h2>
//                 )}
//                 {!interviewStarted && !malpracticeDetected && (
//                     <div>
//                         <button
//                             onClick={startInterview}
//                             className="group flex items-center justify-center gap-2 w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_20px_rgba(79,70,229,0.4)]"
//                         >
//                             Start Interview
//                             <ChevronRight className="w-5 h-5" />
//                         </button>
//                     </div>
//                 )}
//                 <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50 backdrop-blur-sm">
//                     <div className="flex items-center justify-between mb-4">
//                         <div className="flex items-center gap-3">
//                             <Clock className={`w-6 h-6 ${phase === 'reading' ? 'text-amber-400' : phase === 'recording' ? 'text-red-400' : 'text-emerald-400'}`} />
//                             <span className="text-lg font-medium text-gray-200">
//                                 {phase === 'reading' && "Reading Time"}
//                                 {phase === 'recording' && "Recording in Progress"}
//                                 {phase === 'finished' && "Recording Saved"}
//                             </span>
//                         </div>
//                         <span className={`text-3xl font-mono font-bold ${phase === 'reading' ? 'text-amber-400' : phase === 'recording' ? 'text-red-400' : 'text-emerald-400'}`}>
//                             00:{timeLeft.toString().padStart(2, '0')}
//                         </span>
//                     </div>
//                     <div className="w-full bg-gray-950 rounded-full h-2.5 overflow-hidden border border-gray-800">
//                         <div
//                             className={`h-2.5 rounded-full transition-all duration-1000 ease-linear ${phase === 'reading' ? 'bg-amber-400' : phase === 'recording' ? 'bg-red-500' : 'bg-emerald-500'}`}
//                             style={{ width: phase === 'finished' ? '100%' : `${progressPercentage}%` }}
//                         />
//                     </div>
//                     <p className="mt-4 text-sm text-gray-400">
//                         {phase === 'reading' && "Take a moment to gather your thoughts. Recording will start automatically once the timer ends."}
//                         {phase === 'recording' && "Look at the camera and speak clearly. Recording will stop automatically."}
//                         {phase === 'finished' && "Great job! Whenever you're ready, proceed to the next question."}
//                     </p>
//                 </div>
//                 <div className="pt-4">
//                     <button
//                         onClick={handleNextQuestion}
//                         disabled={phase !== 'finished' || malpracticeDetected || !interviewStarted}
//                         className={`group flex items-center justify-center gap-2 w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${phase === 'finished' && !malpracticeDetected && interviewStarted
//                             ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_20px_rgba(79,70,229,0.4)] hover:shadow-[0_0_30px_rgba(79,70,229,0.6)] cursor-pointer'
//                             : 'bg-gray-800 text-gray-500 cursor-not-allowed border border-gray-700'
//                             }`}
//                     >
//                         {currentQIndex === questions.length - 1 ? "Finish Interview" : "Next Question"}
//                         <ChevronRight className={`w-5 h-5 ${phase === 'finished' && interviewStarted ? 'group-hover:translate-x-1 transition-transform' : ''}`} />
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );

// };

// export default QuestionView;


import { Clock, ChevronRight } from 'lucide-react';

function QuestionView({
    questions,
    currentQIndex,
    phase,
    timeLeft,
    progressPercentage,
    interviewStarted,
    malpracticeDetected,
    malpracticeReason,
    startInterview,
    handleNextQuestion,
    totalQuestions,      
}) {

    return (
        <div className="w-1/2 flex flex-col justify-center px-12 py-8 bg-gray-900 rounded-3xl border border-gray-800 shadow-2xl relative">
            <div className="absolute top-10 left-12">
                <span className="text-sm font-semibold tracking-wider text-indigo-400 uppercase">
                    {/* ✅ FIX 1: Use totalQuestions instead of questions.length */}
                    Question {questions[currentQIndex].questionNo} of {totalQuestions}
                </span>
            </div>
            <div className="space-y-10">
                {malpracticeDetected ? (
                    <div className="rounded-lg p-6 bg-red-900/40 border border-red-700">
                        <h2 className="text-3xl font-semibold leading-tight text-red-300 tracking-tight">
                            Malpractice detected
                        </h2>
                        <p className="mt-2 text-sm text-red-200/90">
                            Reason: {malpracticeReason || 'policy violation detected'}.
                        </p>
                        <p className="mt-4 text-sm text-red-100/80">
                            Session will be terminated and you will be redirected.
                        </p>
                    </div>
                ) : (
                    <h2 className="text-2xl font-semibold leading-tight text-white tracking-tight">
                        {questions[currentQIndex].question}
                    </h2>
                )}

                {!interviewStarted && !malpracticeDetected && (
                    <div>
                        <button
                            onClick={startInterview}
                            className="group flex items-center justify-center gap-2 w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_20px_rgba(79,70,229,0.4)]"
                        >
                            Start Interview
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                )}

                <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50 backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <Clock className={`w-6 h-6 ${phase === 'reading' ? 'text-amber-400' : phase === 'recording' ? 'text-red-400' : 'text-emerald-400'}`} />
                            <span className="text-lg font-medium text-gray-200">
                                {phase === 'reading' && "Reading Time"}
                                {phase === 'recording' && "Recording in Progress"}
                                {phase === 'finished' && "Recording Saved"}
                            </span>
                        </div>
                        <span className={`text-3xl font-mono font-bold ${phase === 'reading' ? 'text-amber-400' : phase === 'recording' ? 'text-red-400' : 'text-emerald-400'}`}>
                            00:{timeLeft.toString().padStart(2, '0')}
                        </span>
                    </div>
                    <div className="w-full bg-gray-950 rounded-full h-2.5 overflow-hidden border border-gray-800">
                        <div
                            className={`h-2.5 rounded-full transition-all duration-1000 ease-linear ${phase === 'reading' ? 'bg-amber-400' : phase === 'recording' ? 'bg-red-500' : 'bg-emerald-500'}`}
                            style={{ width: phase === 'finished' ? '100%' : `${progressPercentage}%` }}
                        />
                    </div>
                    <p className="mt-4 text-sm text-gray-400">
                        {phase === 'reading' && "Take a moment to gather your thoughts. Recording will start automatically once the timer ends."}
                        {phase === 'recording' && "Look at the camera and speak clearly. Recording will stop automatically."}
                        {phase === 'finished' && "Great job! Whenever you're ready, proceed to the next question."}
                    </p>
                </div>

                <div className="pt-4">
                    <button
                        onClick={handleNextQuestion}
                        disabled={phase !== 'finished' || malpracticeDetected || !interviewStarted}
                        className={`group flex items-center justify-center gap-2 w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
                            phase === 'finished' && !malpracticeDetected && interviewStarted
                                ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_20px_rgba(79,70,229,0.4)] hover:shadow-[0_0_30px_rgba(79,70,229,0.6)] cursor-pointer'
                                : 'bg-gray-800 text-gray-500 cursor-not-allowed border border-gray-700'
                        }`}
                    >
                        {/* ✅ FIX 2: Use totalQuestions instead of questions.length so "Finish Interview"
                              only shows on the LAST question of the full interview, not end of a slot */}
                        {currentQIndex === totalQuestions - 1 ? "Finish Interview" : "Next Question"}
                        <ChevronRight className={`w-5 h-5 ${phase === 'finished' && interviewStarted ? 'group-hover:translate-x-1 transition-transform' : ''}`} />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default QuestionView;