import React, { useEffect } from 'react';
import {
  Container,
  List,
  ListItem,
  ListItemText,
  Button,
  Typography,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { getQuizzes } from '../../redux/slices/quizSlice';
import { Link } from 'react-router-dom';
import MainLayout from '../../layouts/MainLayout';

function QuizList() {
  const dispatch = useDispatch();
  const quizzes = useSelector((state) => state.quiz.quizzes);

  useEffect(() => {
    dispatch(getQuizzes());
  }, [dispatch]);

  return (
    <MainLayout>
      <Container sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Available Quizzes
        </Typography>

        {quizzes.length > 0 ? (
          <List>
            {quizzes.map((quiz) => (
              <ListItem
                key={quiz._id}  // ✅ FIXED: Use _id instead of id
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  mb: 1,
                  p: 1,
                }}
              >
                <ListItemText
                  primary={quiz.title}
                  secondary={quiz.description}
                  sx={{ mr: 2 }}
                />
                <Button
                  variant="contained"
                  color="primary"
                  component={Link}
                  to={`/quizzes/${quiz._id}`} // ✅ FIXED: Use _id here
                >
                  Details
                </Button>
              </ListItem>
            ))}
          </List>
        ) : (
          <Typography variant="body1" color="text.secondary">
            No quizzes available right now.
          </Typography>
        )}
      </Container>
    </MainLayout>
  );
}

export default QuizList;
