import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingChatbot from './components/ui/FloatingChatbot';

const HomePage = lazy(() => import('./pages/HomePage'));
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));

function App() {
  return (
    <div className="min-h-screen bg-bg text-white">
      <Navbar />
      <Suspense fallback={<div className="p-10 text-center">Loading...</div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:slug" element={<CaseStudyPage />} />
        </Routes>
      </Suspense>
      <FloatingChatbot />
      <Footer />
    </div>
  );
}

export default App;
