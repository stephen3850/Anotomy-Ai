import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { HomePage } from './pages/HomePage';
import { GetStartedPage } from './pages/GetStartedPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { CoursesPage } from './pages/CoursesPage';
import { LearningToolsPage } from './pages/LearningToolsPage';
import { DigitalResourcesPage } from './pages/DigitalResourcesPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { AdminBlogPage } from './pages/AdminBlogPage';
import { GeneratePage } from './pages/GeneratePage';
import { StudyPage } from './pages/StudyPage';
import { StudioPage } from './pages/StudioPage';
import { LibraryPage } from './pages/LibraryPage';
import { EncyclopediaPage } from './pages/EncyclopediaPage';
import { ThreeDExplorerPage } from './pages/ThreeDExplorerPage';
import { QuizPage } from './pages/QuizPage';
import { AITutorPage } from './pages/AITutorPage';
import { VideoGeneratorPage } from './pages/VideoGeneratorPage';
import { NotesUploadPage } from './pages/NotesUploadPage';
import { BulkGeneratePage } from './pages/BulkGeneratePage';
import { DailyChallengePage } from './pages/DailyChallengePage';
import { DashboardPage } from './pages/DashboardPage';
import { AdminPage } from './pages/AdminPage';
import { PricingPage } from './pages/PricingPage';
import { LoginPage } from './pages/LoginPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          {/* Public Website Routes */}
          <Route index element={<HomePage />} />
          <Route path="get-started" element={<GetStartedPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="faqs" element={<FaqPage />} />
          <Route path="courses" element={<CoursesPage />} />
          <Route path="learning-tools" element={<LearningToolsPage />} />
          <Route path="resources" element={<DigitalResourcesPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog/:slug" element={<BlogPostPage />} />

          {/* Core Learning Tools Routes */}
          <Route path="generate" element={<GeneratePage />} />
          <Route path="study" element={<StudyPage />} />
          <Route path="studio" element={<StudioPage />} />
          <Route path="library" element={<LibraryPage />} />
          <Route path="encyclopedia" element={<EncyclopediaPage />} />
          <Route path="3d-explorer" element={<ThreeDExplorerPage />} />
          <Route path="quiz" element={<QuizPage />} />
          <Route path="ai-tutor" element={<AITutorPage />} />
          <Route path="video-generator" element={<VideoGeneratorPage />} />
          <Route path="notes-upload" element={<NotesUploadPage />} />
          <Route path="bulk-generate" element={<BulkGeneratePage />} />
          <Route path="daily-challenge" element={<DailyChallengePage />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="admin" element={<AdminPage />} />
          <Route path="admin/blog" element={<AdminBlogPage />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="login" element={<LoginPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
