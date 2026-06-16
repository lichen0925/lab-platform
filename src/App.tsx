import { useState } from 'react';
import { Header } from './components/Header';
import { LoginPage } from './pages/LoginPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectListPage } from './pages/ProjectListPage';
import { useAuthStore } from './store/authStore';
import type { View } from './types';

export default function App() {
  const token = useAuthStore((state) => state.token);
  const [view, setView] = useState<View>('login');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const openProjects = () => setView('projects');
  const openProjectDetail = (projectId: string) => {
    setSelectedProjectId(projectId);
    setView('project-detail');
  };

  if (!token) {
    return <LoginPage onLoginSuccess={openProjects} />;
  }

  return (
    <div className="min-h-screen bg-[#f5f7fa] text-ink">
      <Header onNavigateProjects={openProjects} />
      <main className="mx-auto w-full max-w-7xl px-5 py-6 sm:px-8">
        {view === 'projects' && <ProjectListPage onOpenProject={openProjectDetail} />}
        {view === 'project-detail' && selectedProjectId && (
          <ProjectDetailPage projectId={selectedProjectId} onBack={openProjects} />
        )}
      </main>
    </div>
  );
}
