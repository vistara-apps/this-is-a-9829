import React, { useState } from 'react';
import { AppShell } from './components/AppShell';
import { Dashboard } from './components/Dashboard';
import { VideoCreator } from './components/VideoCreator';
import { Templates } from './components/Templates';
import { IPProtection } from './components/IPProtection';
import { Monetization } from './components/Monetization';
import { Settings } from './components/Settings';

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [user, setUser] = useState({
    id: 'user-1',
    email: 'creator@example.com',
    subscriptionTier: 'Pro',
    walletAddress: null,
  });

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard user={user} />;
      case 'create':
        return <VideoCreator user={user} />;
      case 'templates':
        return <Templates />;
      case 'ip-protection':
        return <IPProtection user={user} />;
      case 'monetization':
        return <Monetization user={user} />;
      case 'settings':
        return <Settings user={user} setUser={setUser} />;
      default:
        return <Dashboard user={user} />;
    }
  };

  return (
    <AppShell activeSection={activeSection} setActiveSection={setActiveSection}>
      {renderContent()}
    </AppShell>
  );
}

export default App;