import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as quizApi from '../../api/quizApi';

// ------------------------- ASYNC THUNKS -------------------------

export const getQuizzes = createAsyncThunk('quiz/getQuizzes', async (_, { rejectWithValue }) => {
  try {
    const response = await quizApi.getQuizzes();
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || 'Failed to fetch quizzes');
  }
});

export const getQuizById = createAsyncThunk('quiz/getQuizById', async (id, { rejectWithValue }) => {
  try {
    if (!id) throw new Error('Quiz ID is missing');
    const response = await quizApi.getQuizById(id);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || 'Failed to fetch quiz');
  }
});

export const createQuiz = createAsyncThunk('quiz/createQuiz', async (quizData, { rejectWithValue }) => {
  try {
    const response = await quizApi.createQuiz(quizData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || 'Failed to create quiz');
  }
});

export const updateQuiz = createAsyncThunk('quiz/updateQuiz', async ({ id, quizData }, { rejectWithValue }) => {
  try {
    const response = await quizApi.updateQuiz(id, quizData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || 'Failed to update quiz');
  }
});

export const deleteQuiz = createAsyncThunk('quiz/deleteQuiz', async (id, { rejectWithValue }) => {
  try {
    await quizApi.deleteQuiz(id);
    return id;
  } catch (error) {
    return rejectWithValue(error.response?.data || 'Failed to delete quiz');
  }
});

export const getQuestions = createAsyncThunk('quiz/getQuestions', async (quizId, { rejectWithValue }) => {
  try {
    const response = await quizApi.getQuestions(quizId);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || 'Failed to fetch questions');
  }
});

export const createQuestion = createAsyncThunk('quiz/createQuestion', async ({ quizId, questionData }, { rejectWithValue }) => {
  try {
    const response = await quizApi.createQuestion(quizId, questionData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || 'Failed to create question');
  }
});

export const updateQuestion = createAsyncThunk('quiz/updateQuestion', async ({ quizId, questionId, questionData }, { rejectWithValue }) => {
  try {
    const response = await quizApi.updateQuestion(quizId, questionId, questionData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || 'Failed to update question');
  }
});

export const deleteQuestion = createAsyncThunk('quiz/deleteQuestion', async ({ quizId, questionId }, { rejectWithValue }) => {
  try {
    await quizApi.deleteQuestion(quizId, questionId);
    return questionId;
  } catch (error) {
    return rejectWithValue(error.response?.data || 'Failed to delete question');
  }
});

// ------------------------- SLICE -------------------------

const quizSlice = createSlice({
  name: 'quiz',
  initialState: {
    quizzes: [],
    currentQuiz: null,
    questions: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // ---------------------- GET QUIZZES ----------------------
      .addCase(getQuizzes.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getQuizzes.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.quizzes = action.payload;
      })
      .addCase(getQuizzes.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })

      // ---------------------- GET QUIZ BY ID ----------------------
      .addCase(getQuizById.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getQuizById.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.currentQuiz = action.payload;
      })
      .addCase(getQuizById.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })

      // ---------------------- CREATE QUIZ ----------------------
      .addCase(createQuiz.fulfilled, (state, action) => {
        state.quizzes.push(action.payload);
      })

      // ---------------------- UPDATE QUIZ ----------------------
      .addCase(updateQuiz.fulfilled, (state, action) => {
        const index = state.quizzes.findIndex((q) => q._id === action.payload._id);
        if (index !== -1) state.quizzes[index] = action.payload;
      })

      // ---------------------- DELETE QUIZ ----------------------
      .addCase(deleteQuiz.fulfilled, (state, action) => {
        state.quizzes = state.quizzes.filter((q) => q._id !== action.payload);
      })

      // ---------------------- GET QUESTIONS ----------------------
      .addCase(getQuestions.fulfilled, (state, action) => {
        state.questions = action.payload;
      })

      // ---------------------- CREATE QUESTION ----------------------
      .addCase(createQuestion.fulfilled, (state, action) => {
        state.questions.push(action.payload);
      })

      // ---------------------- UPDATE QUESTION ----------------------
      .addCase(updateQuestion.fulfilled, (state, action) => {
        const index = state.questions.findIndex((q) => q._id === action.payload._id);
        if (index !== -1) state.questions[index] = action.payload;
      })

      // ---------------------- DELETE QUESTION ----------------------
      .addCase(deleteQuestion.fulfilled, (state, action) => {
        state.questions = state.questions.filter((q) => q._id !== action.payload);
      });
  },
});

export default quizSlice.reducer;
