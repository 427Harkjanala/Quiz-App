import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';

function ScoreCard({ score, total }) {
  return (
    <Card>
      <CardContent>
        <Typography variant="h5">Your Score: {score} / {total}</Typography>
      </CardContent>
    </Card>
  );
}

export default ScoreCard;