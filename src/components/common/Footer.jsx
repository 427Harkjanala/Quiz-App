import React from 'react';
import { Typography, Container } from '@mui/material';

function Footer() {
  return (
    <footer style={{ marginTop: 'auto', padding: '20px 0', backgroundColor: '#f5f5f5' }}>
      <Container maxWidth="sm">
        <Typography variant="body1" align="center">
          © 2025 Quiz App. All rights reserved.
        </Typography>
      </Container>
    </footer>
  );
}

export default Footer;