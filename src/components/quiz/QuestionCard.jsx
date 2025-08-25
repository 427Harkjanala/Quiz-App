import React from 'react';
import { Card, CardContent, Typography, RadioGroup, FormControlLabel, Radio } from '@mui/material';

function QuestionCard({ question, options, selected, onChange }) {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6">{question}</Typography>
        <RadioGroup value={selected} onChange={onChange}>
          {options.map((option, index) => (
            <FormControlLabel key={index} value={option} control={<Radio />} label={option} />
          ))}
        </RadioGroup>
      </CardContent>
    </Card>
  );
}

export default QuestionCard;