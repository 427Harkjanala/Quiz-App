import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as resultApi from '../../api/resultApi';

export const submitResult = createAsyncThunk('result/submitResult', async (resultData, { rejectWithValue }) => {
  try {
    const response = await resultApi.submitResult(resultData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || 'Failed to submit result');
  }
});

export const getUserResults = createAsyncThunk('result/getUserResults', async (_, { rejectWithValue }) => {
  try {
    const response = await resultApi.getUserResults();
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || 'Failed to fetch results');
  }
});

export const getResultById = createAsyncThunk('result/getResultById', async (id, { rejectWithValue }) => {
  try {
    const response = await resultApi.getResultById(id);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || 'Failed to fetch result');
  }
});

const resultSlice = createSlice({
  name: 'result',
  initialState: {
    results: [],
    currentResult: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(submitResult.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(submitResult.fulfilled, (state, action) => {
        state.loading = false;
        state.results.push(action.payload);
      })
      .addCase(submitResult.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getUserResults.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserResults.fulfilled, (state, action) => {
        state.loading = false;
        state.results = action.payload;
      })
      .addCase(getUserResults.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getResultById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getResultById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentResult = action.payload;
      })
      .addCase(getResultById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default resultSlice.reducer;