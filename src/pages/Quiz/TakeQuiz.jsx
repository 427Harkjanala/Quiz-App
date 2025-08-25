import React, { useState, useEffect } from "react";
import { Container, Typography, Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { getQuestions } from "../../redux/slices/quizSlice";
import { submitResult } from "../../redux/slices/resultSlice";
import { useParams, useNavigate } from "react-router-dom";
import QuestionCard from "../../components/quiz/QuestionCard";
import QuizTimer from "../../components/quiz/QuizTimer";
import MainLayout from "../../layouts/MainLayout";

function TakeQuiz() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { questions, loading, error } = useSelector((state) => state.quiz);
  const [answers, setAnswers] = useState({});
  const [currentQuestion, setCurrentQuestion] = useState(0);

  useEffect(() => {
    if (id) {
      dispatch(getQuestions(id));
    }
  }, [dispatch, id]);

  const handleAnswerChange = (e) => {
    setAnswers({
      ...answers,
      [currentQuestion]: e.target.value,
    });
  };

  const handleSubmit = () => {
    dispatch(submitResult({ quizId: id, answers }));
    navigate("/results");
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      handleSubmit();
    }
  };

  const handleTimeUp = () => {
    handleSubmit();
  };

  if (loading) {
    return (
      <MainLayout>
        <Container>
          <Typography variant="h5" align="center">
            Loading questions...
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
            Failed to load quiz: {error}
          </Typography>
        </Container>
      </MainLayout>
    );
  }

  if (!questions || questions.length === 0) {
    return (
      <MainLayout>
        <Container>
          <Typography variant="h6" align="center">
            No questions available for this quiz.
          </Typography>
        </Container>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Taking Quiz
        </Typography>

        <QuizTimer duration={300} onTimeUp={handleTimeUp} />

        <QuestionCard
          question={questions[currentQuestion].questionText} // Updated from .text
          options={questions[currentQuestion].options}
          selected={answers[currentQuestion] || ""}
          onChange={handleAnswerChange}
        />

        <Button
          variant="contained"
          color="primary"
          sx={{ mt: 2 }}
          onClick={handleNext}
        >
          {currentQuestion < questions.length - 1 ? "Next" : "Submit"}
        </Button>
      </Container>
    </MainLayout>
  );
}

export default TakeQuiz;