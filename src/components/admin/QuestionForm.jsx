import React, { useState } from 'react';
import { TextField, Button } from '@mui/material';
import { useDispatch } from 'react-redux';
import { createQuestion } from '../../redux/slices/quizSlice';

function QuestionForm({ quizId, onSubmit }) {
  const [text, setText] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correct, setCorrect] = useState(0);
  const dispatch = useDispatch();

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(createQuestion({ quizId, text, options, correctIndex: correct }));
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit}>
      <TextField label="Question Text" value={text} onChange={(e) => setText(e.target.value)} fullWidth />
      {options.map((opt, index) => (
        <TextField key={index} label={`Option ${index + 1}`} value={opt} onChange={(e) => handleOptionChange(index, e.target.value)} fullWidth />
      ))}
      <TextField label="Correct Option Index" type="number" value={correct} onChange={(e) => setCorrect(parseInt(e.target.value))} fullWidth />
      <Button type="submit" variant="contained" color="primary">Add Question</Button>
    </form>
  );
}

export default QuestionForm;