import React, { useEffect } from 'react';
import { Container, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { getUserResults } from '../../redux/slices/resultSlice';
import ScoreCard from '../../components/quiz/ScoreCard';
import MainLayout from '../../layouts/MainLayout';

function Results() {
  const dispatch = useDispatch();
  const { results, loading, error } = useSelector((state) => state.result);

  useEffect(() => {
    dispatch(getUserResults());
  }, [dispatch]);

  if (loading) {
    return (
      <MainLayout>
        <Container>
          <Typography variant="h5" align="center">
            Loading results...
          </Typography>
        </Container>
      </MainLayout>
    );
  }

  if (error) {
    return (
      <MainLayout>
        <Container>
          <Typography variant="h6" color="error" align="center">
            Failed to load results: {error}
          </Typography>
        </Container>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Container>
        <Typography variant="h4">Your Results</Typography>
        {results && results.length > 0 ? (
          results.map((result) => (
            <ScoreCard key={result._id} score={result.score} total={result.total} />
          ))
        ) : (
          <Typography variant="h6" align="center">
            No results available.
          </Typography>
        )}
      </Container>
    </MainLayout>
  );
}

export default Results;