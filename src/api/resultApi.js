import axios from './axiosInstance';

export const submitResult = (resultData) => axios.post('/results', resultData);
export const getUserResults = () => axios.get('/results');
export const getResultById = (id) => axios.get(`/results/${id}`);