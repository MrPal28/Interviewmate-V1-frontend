
import { fetchNextSlot } from "../services/InterviewService";
import { useState } from "react";

const FetchNextSlot = ({ sessionId, remanning, level, onSuccess }) => {
  const [isLoading, setIsLoading] = useState(false);

const fetchQuestions = async () => {
  try {
    setIsLoading(true);
    const res = await fetchNextSlot({ sessionId, remanning, level });
    
    console.log("Next slot response:", res);
    
    // Axios puts the body in .data, and your backend puts the payload in .data
    const apiPayload = res.data; 
    
    if (apiPayload && apiPayload.questions) {
      // Pass the new data back to the Interview component
      onSuccess(apiPayload.questions, apiPayload.remaining);
    } else {
      console.error("API Response structure mismatch:", res.data);
    }

  } catch (err) {
    console.error('Error fetching next slot: ', err);
  } finally {
    setIsLoading(false);
  }
};


  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-950 bg-opacity-90 z-50">
      <div className="bg-gray-900 text-white p-8 rounded-2xl shadow-2xl w-full max-w-md text-center border border-gray-800">
        <h2 className="text-2xl font-bold mb-4 text-emerald-400">Slot Completed</h2>
        <p className="text-gray-300 mb-8">
          You have finished this slot of questions. Take a deep breath, and click below when you are ready to continue.
        </p>
        <button
          onClick={fetchQuestions}
          disabled={isLoading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed px-8 py-3 rounded-lg font-semibold transition-colors w-full"
        >
          {isLoading ? "Loading Next Questions..." : "Fetch Next Slot"}
        </button>
      </div>
    </div>
  );
};

export default FetchNextSlot;