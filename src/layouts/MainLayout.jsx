import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { Container } from '@mui/material'; // ✅ Updated import

function MainLayout({ children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <Container maxWidth="lg" style={{ flex: 1, padding: '20px 0' }}>
        {children}
      </Container>
      <Footer />
    </div>
  );
}

export default MainLayout;
