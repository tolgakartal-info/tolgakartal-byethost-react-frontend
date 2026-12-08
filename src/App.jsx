import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PublicLayout from './layouts/public/PublicLayout';
import HomePage from './pages/public/HomePage';
import ClassDetailPage from './pages/public/ClassDetailPage';
import NotesPage from './pages/public/NotesPage';
import AnnouncementsPage from './pages/public/AnnouncementsPage';
import DownloadsPage from './pages/public/DownloadsPage';
import LessonDetailPage from './pages/public/LessonDetailPage';

import AdminLayout from './layouts/admin/AdminLayout';
import ProtectedRoute from './components/admin/ProtectedRoute';
import LoginPage from './pages/admin/LoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminGradesPage from './pages/admin/GradesPage';
import AdminLessonPage from './pages/admin/LessonPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC TARAFI */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="siniflar/:lessonSlug" element={<ClassDetailPage />} />
          <Route path="notlar/:lessonSlug" element={<NotesPage />} />
          <Route path="duyurular/:gradeSlug" element={<AnnouncementsPage />} />
          <Route path="indirmeler" element={<DownloadsPage />} />
          <Route path="konu-detay/:lessonId" element={<LessonDetailPage />} />
        </Route>

        {/* ADMIN GİRİŞ */}
        <Route path="/admin/login" element={<LoginPage />} />

        {/* KORUMALI ADMIN TARAFI */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboardPage />} />
          <Route path="siniflar" element={<AdminGradesPage />} />
          <Route path="dersler" element={<AdminLessonPage />} />
          <Route path="notlar" element={<AdminDashboardPage />} />
          <Route path="duyurular" element={<AdminDashboardPage />} />
          <Route path="indirmeler" element={<AdminDashboardPage />} />
        </Route>

        {/* TANIMSIZ ROTALAR */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;