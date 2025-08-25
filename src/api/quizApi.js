import axios from "./axiosInstance";

// ✅ Quiz APIs
export const getQuizzes = () => axios.get("/quizzes");
export const getQuizById = (id) => axios.get(`/quizzes/${id}`);
export const createQuiz = (quizData) => axios.post("/quizzes", quizData);
export const updateQuiz = (id, quizData) => axios.put(`/quizzes/${id}`, quizData);
export const deleteQuiz = (id) => axios.delete(`/quizzes/${id}`);

// ✅ Questions APIs
export const getQuestions = (quizId) => axios.get(`/quizzes/${quizId}/questions`);
export const createQuestion = (quizId, data) =>
  axios.post(`/quizzes/${quizId}/questions`, data);
export const updateQuestion = (quizId, qid, data) =>
  axios.put(`/quizzes/${quizId}/questions/${qid}`, data);
export const deleteQuestion = (quizId, qid) =>
  axios.delete(`/quizzes/${quizId}/questions/${qid}`);
