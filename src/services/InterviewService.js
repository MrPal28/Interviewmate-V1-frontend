import axios from 'axios';

const SUBMIT_ANSWER_URL = 'https://api.interviewmate.site/api/v1/interviews/submit-answer';
const NEXT_SLOT_URL = 'https://api.interviewmate.site/api/v1/interviews/next-slot';
// const SUBMIT_ANSWER_URL = 'http://localhost/api/v1/interviews/submit-answer';
// const NEXT_SLOT_URL = 'http://localhost/api/v1/interviews/next-slot';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
};

export const submitAnswer = async ({ sessionId, questionNo, question, videoUrl, totalNumberOfQuestion }) => {
  console.log("valu from submit", sessionId, questionNo, question, videoUrl, totalNumberOfQuestion);
  const response = await axios.post(
    SUBMIT_ANSWER_URL,
    { sessionId, questionNo, question, videoUrl, totalNumberOfQuestion },
    { headers: getAuthHeaders() }
  );
  return response;
};

export const fetchNextSlot = async ({ sessionId, remanning, level }) => {
  console.log(`from js file ${sessionId} ${remanning} ${level}`);
  const response = await axios.post(
    NEXT_SLOT_URL,
    { sessionId, remanning, level },
    { headers: getAuthHeaders() }
  );
  console.log(response);
  return response;
};