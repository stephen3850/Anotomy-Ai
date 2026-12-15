import React, { Suspense, lazy } from 'react';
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
import { GeneratePage } from './pages/GeneratePage';
import { StudyPage } from './pages/StudyPage';
import { LibraryPage } from './pages/LibraryPage';
import { EncyclopediaPage } from './pages/EncyclopediaPage';
import { PricingPage } from './pages/PricingPage';
import { LoginPage } from './pages/LoginPage';
import { RotateCcw } from 'lucide-react';

// Lazy Loaded Heavy Modules (Code Splitting)
const StudioPage = lazy(() => import('./pages/StudioPage').then((m) => ({ default: m.StudioPage })));
const ThreeDExplorerPage = lazy(() => import('./pages/ThreeDExplorerPage').then((m) => ({ default: m.ThreeDExplorerPage })));
const QuizPage = lazy(() => import('./pages/QuizPage').then((m) => ({ default: m.QuizPage })));
const AITutorPage = lazy(() => import('./pages/AITutorPage').then((m) => ({ default: m.AITutorPage })));
const VideoGeneratorPage = lazy(() => import('./pages/VideoGeneratorPage').then((m) => ({ default: m.VideoGeneratorPage })));
const NotesUploadPage = lazy(() => import('./pages/NotesUploadPage').then((m) => ({ default: m.NotesUploadPage })));
const BulkGeneratePage = lazy(() => import('./pages/BulkGeneratePage').then((m) => ({ default: m.BulkGeneratePage })));
const DailyChallengePage = lazy(() => import('./pages/DailyChallengePage').then((m) => ({ default: m.DailyChallengePage })));
const DashboardPage = lazy(() => import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage })));
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));
const AdminBlogPage = lazy(() => import('./pages/AdminBlogPage').then((m) => ({ default: m.AdminBlogPage })));
const SystemHealthPage = lazy(() => import('./pages/SystemHealthPage').then((m) => ({ default: m.SystemHealthPage })));

const LoadingFallback = () => (
  <div className="min-h-[400px] flex items-center justify-center space-x-2 text-teal-700 font-bold text-sm">
    <RotateCcw className="w-5 h-5 animate-spin text-teal-600" />
    <span>Loading Anatomical Module...</span>
  </div>
);

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          {/* Core Fast Routes */}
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
          <Route path="generate" element={<GeneratePage />} />
          <Route path="study" element={<StudyPage />} />
          <Route path="library" element={<LibraryPage />} />
          <Route path="encyclopedia" element={<EncyclopediaPage />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="login" element={<LoginPage />} />

          {/* Lazy Loaded Heavy Routes */}
          <Route
            path="studio"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <StudioPage />
              </Suspense>
            }
          />
          <Route
            path="3d-explorer"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <ThreeDExplorerPage />
              </Suspense>
            }
          />
          <Route
            path="quiz"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <QuizPage />
              </Suspense>
            }
          />
          <Route
            path="ai-tutor"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <AITutorPage />
              </Suspense>
            }
          />
          <Route
            path="video-generator"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <VideoGeneratorPage />
              </Suspense>
            }
          />
          <Route
            path="notes-upload"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <NotesUploadPage />
              </Suspense>
            }
          />
          <Route
            path="bulk-generate"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <BulkGeneratePage />
              </Suspense>
            }
          />
          <Route
            path="daily-challenge"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <DailyChallengePage />
              </Suspense>
            }
          />
          <Route
            path="dashboard"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <DashboardPage />
              </Suspense>
            }
          />
          <Route
            path="admin"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <AdminPage />
              </Suspense>
            }
          />
          <Route
            path="admin/blog"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <AdminBlogPage />
              </Suspense>
            }
          />
          <Route
            path="admin/system-health"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <SystemHealthPage />
              </Suspense>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
