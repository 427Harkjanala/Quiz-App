import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PrivateRoute from './PrivateRoute';
import AdminRoute from './AdminRoute';
import Home from '../pages/Home/Home';
import Login from '../pages/Auth/Login';
import Register from '../pages/Auth/Register';
import Profile from '../pages/Auth/Profile';
import QuizList from '../pages/Quiz/QuizList';
import QuizDetails from '../pages/Quiz/QuizDetails';
import TakeQuiz from '../pages/Quiz/TakeQuiz';
import Results from '../pages/Quiz/Results';
import Dashboard from '../pages/Admin/Dashboard';
import ManageQuizzes from '../pages/Admin/ManageQuizzes';
import ManageQuestions from '../pages/Admin/ManageQuestions';
import NotFound from '../pages/NotFound';

function AppRoutes() {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Private routes */}
        <Route element={<PrivateRoute />}>
          <Route path="/profile" element={<Profile />} />
          <Route path="/quizzes" element={<QuizList />} />
          <Route path="/quizzes/:id" element={<QuizDetails />} />
          <Route path="/take-quiz/:id" element={<TakeQuiz />} />
          <Route path="/results" element={<Results />} />
        </Route>

        {/* Admin routes */}
        <Route element={<AdminRoute />}>
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/manage-quizzes" element={<ManageQuizzes />} />
          <Route path="/admin/manage-questions" element={<ManageQuestions />} />
        </Route>

        {/* Catch-all 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default AppRoutes;
