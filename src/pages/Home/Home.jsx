import React from 'react';
import { Container, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import MainLayout from '../../layouts/MainLayout';

function Home() {
  return (
    <MainLayout>
      <Container>
        <Typography variant="h3" align="center">Welcome to Quiz App</Typography>
        <Typography align="center">Test your knowledge with our quizzes!</Typography>
        <Button variant="contained" color="primary" component={Link} to="/quizzes" style={{ display: 'block', margin: '20px auto' }}>
          Browse Quizzes
        </Button>
      </Container>
    </MainLayout>
  );
}

export default Home;