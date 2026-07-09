import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import LinkedInOptimizer from './pages/LinkedInOptimizer';
import JobTracker from './pages/JobTracker';
import SkillGap from './pages/SkillGap';
import Analytics from './pages/Analytics';
import AIAssistant from './pages/AIAssistant';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'resume', element: <ResumeAnalyzer /> },
      { path: 'linkedin', element: <LinkedInOptimizer /> },
      { path: 'jobs', element: <JobTracker /> },
      { path: 'skills', element: <SkillGap /> },
      { path: 'analytics', element: <Analytics /> },
      { path: 'ai', element: <AIAssistant /> },
      { path: 'settings', element: <Settings /> },
      { path: 'profile', element: <Profile /> },
    ],
  },
  { path: '*', element: <NotFound /> },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
