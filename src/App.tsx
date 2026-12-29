import React from 'react';
import { CalculatorsModule } from './components/calculators/CalculatorsModule';
import { SafetyModal } from './components/common/SafetyBanner';
import { DiagnosticsModule } from './components/diagnostics/DiagnosticsModule';
import { GuidesModule } from './components/guides/GuidesModule';
import { BottomNav } from './components/layout/BottomNav';
import { Header } from './components/layout/Header';
import { PhasesModule } from './components/phases/PhasesModule';
import { ProjectsModule } from './components/projects/ProjectsModule';
import { AppProvider, useApp } from './context/AppContext';

const AppShell: React.FC = () => {
  const { activeTab } = useApp();

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)' }}>
      <Header />
      <main className="mx-auto max-w-4xl px-3 pt-4 pb-safe-nav sm:px-4">
        {activeTab === 'phases' && <PhasesModule />}
        {activeTab === 'calculators' && <CalculatorsModule />}
        {activeTab === 'guides' && <GuidesModule />}
        {activeTab === 'diagnostics' && <DiagnosticsModule />}
        {activeTab === 'projects' && <ProjectsModule />}
      </main>
      <BottomNav />
      <SafetyModal />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

export default App;
