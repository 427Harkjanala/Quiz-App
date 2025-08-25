import React, { useState } from 'react';
import Sidebar from '../components/common/Sidebar';
import { Container, IconButton } from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu'; // ✅ Updated import

function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div style={{ flex: 1 }}>
        <IconButton onClick={() => setSidebarOpen(true)}>
          <MenuIcon />
        </IconButton>
        <Container maxWidth="lg" style={{ padding: '20px' }}>
          {children}
        </Container>
      </div>
    </div>
  );
}

export default AdminLayout;
