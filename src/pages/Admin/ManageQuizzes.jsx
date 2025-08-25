import React, { useEffect, useState } from 'react';
import { Container, Typography, Button, List, ListItem, ListItemText } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { getQuizzes, deleteQuiz } from '../../redux/slices/quizSlice';
import QuizForm from '../../components/admin/QuizForm';
import AdminLayout from '../../layouts/AdminLayout';

function ManageQuizzes() {
  const dispatch = useDispatch();
  const quizzes = useSelector((state) => state.quiz.quizzes);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    dispatch(getQuizzes());
  }, [dispatch]);

  return (
    <AdminLayout>
      <Container>
        <Typography variant="h4">Manage Quizzes</Typography>
        <Button onClick={() => setShowForm(!showForm)}>Add New Quiz</Button>

        {showForm && <QuizForm onSubmit={() => setShowForm(false)} />}

        <List>
          {quizzes.map((quiz) => (
            <ListItem key={quiz._id}> {/* ✅ Use _id from MongoDB */}
              <ListItemText primary={quiz.title} />
              <Button onClick={() => dispatch(deleteQuiz(quiz._id))}>Delete</Button> {/* ✅ Also _id here */}
            </ListItem>
          ))}
        </List>
      </Container>
    </AdminLayout>
  );
}

export default ManageQuizzes;
