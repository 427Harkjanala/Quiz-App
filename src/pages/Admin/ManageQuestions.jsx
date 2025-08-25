import React, { useEffect, useState } from 'react';
import { Container, Typography, Button, List, ListItem, ListItemText, Select, MenuItem } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { getQuizzes, getQuestions, deleteQuestion } from '../../redux/slices/quizSlice';
import QuestionForm from '../../components/admin/QuestionForm';
import AdminLayout from '../../layouts/AdminLayout';

function ManageQuestions() {
  const dispatch = useDispatch();
  const quizzes = useSelector((state) => state.quiz.quizzes);
  const questions = useSelector((state) => state.quiz.questions);
  const [selectedQuiz, setSelectedQuiz] = useState(''); // ✅ default empty string
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    dispatch(getQuizzes());
  }, [dispatch]);

  useEffect(() => {
    if (selectedQuiz) {
      dispatch(getQuestions(selectedQuiz));
    }
  }, [selectedQuiz, dispatch]);

  return (
    <AdminLayout>
      <Container>
        <Typography variant="h4">Manage Questions</Typography>

        <Select
          value={selectedQuiz || ''} // ✅ ensure controlled
          onChange={(e) => setSelectedQuiz(e.target.value)}
        >
          <MenuItem value="">Select Quiz</MenuItem>
          {quizzes.map((quiz) => (
            <MenuItem key={quiz._id} value={quiz._id}> {/* ✅ unique key */}
              {quiz.title}
            </MenuItem>
          ))}
        </Select>

        {selectedQuiz && (
          <>
            <Button onClick={() => setShowForm(!showForm)}>Add New Question</Button>
            {showForm && <QuestionForm quizId={selectedQuiz} onSubmit={() => setShowForm(false)} />}
            
            <List>
              {questions.map((question) => (
                <ListItem key={question._id}> {/* ✅ unique key */}
                  <ListItemText primary={question.questionText} /> {/* match your data field */}
                  <Button
                    onClick={() =>
                      dispatch(deleteQuestion({ quizId: selectedQuiz, questionId: question._id }))
                    }
                  >
                    Delete
                  </Button>
                </ListItem>
              ))}
            </List>
          </>
        )}
      </Container>
    </AdminLayout>
  );
}

export default ManageQuestions;
