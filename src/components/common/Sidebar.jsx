import React from 'react';
import { Drawer, List, ListItem, ListItemText } from '@mui/material';
import { Link } from 'react-router-dom';

function Sidebar({ open, onClose }) {
  return (
    <Drawer variant="temporary" open={open} onClose={onClose}>
      <List>
        <ListItem button component={Link} to="/admin/dashboard">
          <ListItemText primary="Dashboard" />
        </ListItem>
        <ListItem button component={Link} to="/admin/manage-quizzes">
          <ListItemText primary="Manage Quizzes" />
        </ListItem>
        <ListItem button component={Link} to="/admin/manage-questions">
          <ListItemText primary="Manage Questions" />
        </ListItem>
      </List>
    </Drawer>
  );
}

export default Sidebar;