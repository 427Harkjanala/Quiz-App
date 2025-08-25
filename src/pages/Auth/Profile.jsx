import React from 'react';
import { Container, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import MainLayout from '../../layouts/MainLayout';

function Profile() {
  const user = useSelector((state) => state.auth.user);

  return (
    <MainLayout>
      <Container>
        <Typography variant="h4">Profile</Typography>
        {user && (
          <>
            <Typography>Name: {user.name}</Typography>
            <Typography>Email: {user.email}</Typography>
          </>
        )}
      </Container>
    </MainLayout>
  );
}

export default Profile;