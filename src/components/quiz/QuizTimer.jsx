import React, { useState, useEffect } from 'react';
import { Typography } from '@mui/material';

function QuizTimer({ duration, onTimeUp }) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }
    const timer = setInterval(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, onTimeUp]);

  return <Typography>Time left: {timeLeft} seconds</Typography>;
}

export default QuizTimer;