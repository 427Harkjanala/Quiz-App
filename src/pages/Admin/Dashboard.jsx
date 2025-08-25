import React, { useEffect, useState } from 'react';
import { Typography, Paper, Grid } from '@mui/material';
import AdminLayout from '../../layouts/AdminLayout';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid, LabelList, Cell } from 'recharts';
import axios from 'axios';

function Dashboard() {
  const [quizStats, setQuizStats] = useState([]);

  useEffect(() => {
    axios.get('/api/quizzes') // replace with your API endpoint
      .then(res => {
        const data = res.data.map(quiz => ({
          name: quiz.title,
          questions: quiz.questions.length,
          color: `#${Math.floor(Math.random()*16777215).toString(16)}` // random color
        }));
        setQuizStats(data);
      })
      .catch(err => console.log(err));
  }, []);

  return (
    <AdminLayout>
      <Typography variant="h4" gutterBottom>Admin Dashboard</Typography>

      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Paper style={{ padding: '20px' }}>
            <Typography variant="h6" gutterBottom>Number of Questions per Quiz</Typography>

            <ResponsiveContainer width="100%" height={400}>
              <BarChart
                data={quizStats}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                barCategoryGap="15%"
              >
                {/* SVG Gradients */}
                <defs>
                  {quizStats.map((entry, index) => (
                    <linearGradient id={`gradient-${index}`} key={index} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={entry.color} stopOpacity={0.8}/>
                      <stop offset="100%" stopColor={entry.color} stopOpacity={0.3}/>
                    </linearGradient>
                  ))}
                </defs>

                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip cursor={{ fill: 'rgba(0,0,0,0.1)' }} />
                <Legend />

                <Bar
                  dataKey="questions"
                  isAnimationActive={true}
                  animationDuration={1500}
                  radius={[10, 10, 0, 0]} // rounded top corners
                >
                  <LabelList dataKey="questions" position="top" />
                  {quizStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={`url(#gradient-${index})`} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>
    </AdminLayout>
  );
}

export default Dashboard;
