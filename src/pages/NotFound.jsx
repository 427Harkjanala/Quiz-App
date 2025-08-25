import React from 'react';
import { Container, Typography } from '@mui/material';
import MainLayout from "../layouts/MainLayout";


function NotFound() {
  return (
    <MainLayout>
      <Container>
        <Typography variant="h4" align="center">404 - Page Not Found</Typography>
      </Container>
    </MainLayout>
  );
}

export default NotFound;