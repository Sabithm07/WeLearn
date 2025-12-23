import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';
import CourseCatalog from './pages/WeLearn/CourseCatalog';
import CourseDetail from './pages/WeLearn/CourseDetail';
import MyLearning from './pages/WeLearn/MyLearning';
import JobListings from './pages/WeEmploy/JobListings';
import JobDetail from './pages/WeEmploy/JobDetail';
import MyApplications from './pages/WeEmploy/MyApplications';
import EducatorDashboard from './pages/WeEducate/EducatorDashboard';
import ManageCourses from './pages/WeEducate/ManageCourses';
import CreateCourse from './pages/WeEducate/CreateCourse';

function AppContent() {
  const { loading, setCurrentPortal } = useApp();
  const [currentPath, setCurrentPath] = useState('/');

  useEffect(() => {
    const path = window.location.hash.slice(1) || '/';
    setCurrentPath(path);
    updatePortalFromPath(path);
  }, []);

  const navigate = (path: string) => {
    window.location.hash = path;
    setCurrentPath(path);
    updatePortalFromPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updatePortalFromPath = (path: string) => {
    if (path.startsWith('/welearn') || path.startsWith('/course/')) {
      setCurrentPortal('welearn');
    } else if (path.startsWith('/weemploy') || path.startsWith('/job/')) {
      setCurrentPortal('weemploy');
    } else if (path.startsWith('/weeducate')) {
      setCurrentPortal('weeducate');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner" />
      </div>
    );
  }

  const renderPage = () => {
    if (currentPath === '/' || currentPath === '') {
      return <Landing onNavigate={navigate} />;
    }

    if (currentPath === '/auth/login') {
      return <Login onNavigate={navigate} />;
    }

    if (currentPath === '/auth/signup') {
      return <Signup onNavigate={navigate} />;
    }

    if (currentPath === '/dashboard') {
      return <Dashboard onNavigate={navigate} />;
    }

    if (currentPath === '/settings' || currentPath.startsWith('/settings/')) {
      return <Settings onNavigate={navigate} />;
    }

    if (currentPath === '/welearn') {
      return <CourseCatalog onNavigate={navigate} />;
    }

    if (currentPath === '/welearn/my-learning') {
      return <MyLearning onNavigate={navigate} />;
    }

    if (currentPath.startsWith('/welearn/course/')) {
      const courseId = currentPath.split('/')[3];
      return <CourseDetail courseId={courseId} onNavigate={navigate} />;
    }

    if (currentPath.startsWith('/course/')) {
      const courseId = currentPath.split('/')[2];
      return <CourseDetail courseId={courseId} onNavigate={navigate} />;
    }

    if (currentPath === '/weemploy') {
      return <JobListings onNavigate={navigate} />;
    }

    if (currentPath === '/weemploy/my-applications') {
      return <MyApplications onNavigate={navigate} />;
    }

    if (currentPath.startsWith('/weemploy/job/')) {
      const jobId = currentPath.split('/')[3];
      return <JobDetail jobId={jobId} onNavigate={navigate} />;
    }

    if (currentPath.startsWith('/job/')) {
      const jobId = currentPath.split('/')[2];
      return <JobDetail jobId={jobId} onNavigate={navigate} />;
    }

    if (currentPath === '/weeducate') {
      return <EducatorDashboard onNavigate={navigate} />;
    }

    if (currentPath === '/weeducate/courses') {
      return <ManageCourses onNavigate={navigate} />;
    }

    if (currentPath === '/weeducate/create-course') {
      return <CreateCourse onNavigate={navigate} />;
    }

    if (currentPath.startsWith('/weeducate/edit-course/')) {
      const courseId = currentPath.split('/')[3];
      return <CreateCourse onNavigate={navigate} courseId={courseId} />;
    }

    if (currentPath === '/help') {
      return (
        <div className="min-h-screen pt-24 pb-12 px-4">
          <div className="max-w-4xl mx-auto glass rounded-2xl p-12">
            <h1 className="text-4xl font-bold mb-4">Help Center</h1>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              Get help and support for using WeConnect.
            </p>
          </div>
        </div>
      );
    }

    if (currentPath === '/notifications') {
      return (
        <div className="min-h-screen pt-24 pb-12 px-4">
          <div className="max-w-4xl mx-auto glass rounded-2xl p-12">
            <h1 className="text-4xl font-bold mb-4">Notifications</h1>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              You have no new notifications.
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen pt-24 pb-12 px-4">
        <div className="max-w-4xl mx-auto glass rounded-2xl p-12 text-center">
          <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
          <p className="mb-8" style={{ color: 'var(--color-text-secondary)' }}>
            The page you're looking for doesn't exist.
          </p>
          <button onClick={() => navigate('/')} className="btn-primary">
            Go Home
          </button>
        </div>
      </div>
    );
  };

  const showFooter = !currentPath.startsWith('/auth/');

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar onNavigate={navigate} currentPath={currentPath} />
      <main
        id="main-content"
        className="flex-1 page-enter"
        role="main"
        aria-label="Main content"
      >
        {renderPage()}
      </main>
      {showFooter && <Footer onNavigate={navigate} />}
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
