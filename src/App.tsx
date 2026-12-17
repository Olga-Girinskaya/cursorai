import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProjectsProvider } from './context/ProjectsContext';
import { HomePage } from './pages/HomePage';
import { ProjectWorkspace } from './pages/ProjectWorkspace';

export default function App() {
  return (
    <ProjectsProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/project/:projectId" element={<ProjectWorkspace />} />
          <Route path="/project/:projectId/:tabId" element={<ProjectWorkspace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ProjectsProvider>
  );
}