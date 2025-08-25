import React, { useEffect } from 'react';
import { Container, Typography, Button } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { getQuizById } from '../../redux/slices/quizSlice';
import { useParams, Link } from 'react-router-dom';
import MainLayout from '../../layouts/MainLayout';

function QuizDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const quiz = useSelector((state) => state.quiz.currentQuiz);

  useEffect(() => {
    if (id) {
      dispatch(getQuizById(id));
    }
  }, [dispatch, id]);

  return (
    <MainLayout>
      <Container sx={{ mt: 4 }}>
        {quiz ? (
          <>
            <Typography variant="h4" gutterBottom>
              {quiz.title}
            </Typography>
            <Typography variant="body1" sx={{ mb: 2 }}>
              {quiz.description}
            </Typography>
            <Button
              variant="contained"
              color="primary"
              component={Link}
              to={`/take-quiz/${quiz._id}`} // ✅ Use _id here
            >
              Start Quiz
            </Button>
          </>
        ) : (
          <Typography>Loading quiz details...</Typography>
        )}
      </Container>
    </MainLayout>
  );
}

export default QuizDetails;
