import axios from 'axios';
import { SUBMIT_ANSWER_URL, NEXT_SLOT_URL, USER_REPORT } from '../config/api';


const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
};

export const submitAnswer = async ({ sessionId, questionNo, question, videoUrl, totalNumberOfQuestion }) => {
  const response = await axios.post(
    SUBMIT_ANSWER_URL,
    { sessionId, questionNo, question, videoUrl, totalNumberOfQuestion },
    { headers: getAuthHeaders() }
  );
  return response;
};

export const fetchNextSlot = async ({ sessionId, remanning, level }) => {
  const response = await axios.post(
    NEXT_SLOT_URL,
    { sessionId, remanning, level },
    { headers: getAuthHeaders() }
  );
  return response;
};


export const interviewUserReport = async () => {
  const response = await axios.get(USER_REPORT, {
    headers: getAuthHeaders()
  });
  return response;
};