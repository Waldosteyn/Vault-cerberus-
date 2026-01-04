
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Explorer from './components/Explorer';
import AdminPanel from './components/AdminPanel';
import SecurityLogs from './components/SecurityLogs';
import Settings from './components/Settings';
import PasskeyModal from './components/PasskeyModal';
import RegistrationModal from './components/RegistrationModal';
import VaultContentsModal from './components/VaultContentsModal';
import { VaultView, DriveState, CerberusUser } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<VaultView>(VaultView.DASHBOARD);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isVaultInitialized, setIsVaultInitialized] = useState(() => {
    return localStorage.getItem('cerberus_vault_initialized') === 'true';
  });
  const [showPasskey, setShowPasskey] = useState(false);
  const [showRegistration, setShowRegistration] = useState(false);
  const [showVaultContents, setShowVaultContents] = useState(false);
  const [notification, setNotification] = useState<{message: string, type: 'info' | 'error'} | null>(null);
  
  const [primaryUser, setPrimaryUser] = useState<CerberusUser | null>(() => {
    const saved = localStorage.getItem('cerberus_primary_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [driveState, setDriveState] = useState<DriveState>({
    isConnected: true,
    isMounted: false,
    isIsolated: true,
    encryptionLevel: 'AES-256',
    storageUsed: 42.5,
    storageTotal: 256
  });

  useEffect(() => {
    if (!primaryUser) {
      setShowRegistration(true);
    } else {
      const lastChange = new Date(primaryUser.lastPasswordChange);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      
      if (lastChange < weekAgo) {
        setNotification({
          message: "Weekly Security Alert: Passkey update required for maximum safety.",
          type: 'info'
        });
      }
    }
  }, [primaryUser]);

  const handleUnlockRequest = () => {
    if (!primaryUser) {
      setNotification({ message: "No primary user registered. Setup required.", type: 'error' });
      return;
    }
    setShowPasskey(true);
  };

  const onPasskeySuccess = () => {
    setIsUnlocked(true);
    setShowPasskey(false);
    setDriveState(prev => ({ ...prev, isMounted: true }));
    setShowVaultContents(true);
  };

  const handleLock = () => {
    setIsUnlocked(false);
    setShowVaultContents(false);
    setDriveState(prev => ({ ...prev, isMounted: false }));
    setCurrentView(VaultView.DASHBOARD);
  };

  const handleInitializeVault = () => {
    if (!primaryUser) {
      setNotification({ message: "Registration required before vault setup.", type: 'error' });
      return;
    }
    setNotification({ message: "Initializing Cerberus Secure Partition...", type: 'info' });
    setTimeout(() => {
      setIsVaultInitialized(true);
      localStorage.setItem('cerberus_vault_initialized', 'true');
      setNotification({ message: "Vault File Created successfully on External Drive.", type: 'info' });
    }, 2000);
  };

  const handlePrimaryRegistration = (user: CerberusUser) => {
    if (primaryUser) {
      setNotification({ message: "Primary User already registered.", type: 'error' });
      return;
    }
    localStorage.setItem('cerberus_primary_user', JSON.stringify(user));
    setPrimaryUser(user);
    setShowRegistration(false);
    setNotification({ message: "Primary setup complete. Cerberus Protocol active.", type: 'info' });
  };

  const triggerRegistration = () => {
    if (primaryUser) {
      setNotification({ message: "Primary User already registered.", type: 'error' });
    } else {
      setShowRegistration(true);
    }
  };

  const renderView = () => {
    switch (currentView) {
      case VaultView.DASHBOARD:
        return (
          <Dashboard 
            driveState={driveState} 
            onUnlock={handleUnlockRequest} 
            isUnlocked={isUnlocked} 
            onLock={handleLock} 
            isVaultInitialized={isVaultInitialized}
            onInitialize={handleInitializeVault}
            onRegisterPrimary={triggerRegistration}
            hasPrimary={!!primaryUser}
          />
        );
      case VaultView.EXPLORER:
        return isUnlocked ? <Explorer /> : <Dashboard driveState={driveState} onUnlock={handleUnlockRequest} isUnlocked={isUnlocked} onLock={handleLock} isVaultInitialized={isVaultInitialized} onInitialize={handleInitializeVault} onRegisterPrimary={triggerRegistration} hasPrimary={!!primaryUser} />;
      case VaultView.ADMIN:
        return <AdminPanel isPrimary={primaryUser?.role === 'PRIMARY'} />;
      case VaultView.LOGS:
        return <SecurityLogs />;
      case VaultView.SETTINGS:
        return <Settings driveState={driveState} setDriveState={setDriveState} onKeyChange={() => setNotification({message: "Passkey rotation successful.", type: 'info'})}/>;
      default:
        return <Dashboard driveState={driveState} onUnlock={handleUnlockRequest} isUnlocked={isUnlocked} onLock={handleLock} isVaultInitialized={isVaultInitialized} onInitialize={handleInitializeVault} onRegisterPrimary={triggerRegistration} hasPrimary={!!primaryUser} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden cyber-grid">
      <Sidebar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        isUnlocked={isUnlocked}
        user={primaryUser}
      />
      
      <main className="flex-1 overflow-y-auto relative p-6">
        <div className="max-w-7xl mx-auto h-full">
          {renderView()}
        </div>
      </main>

      {showPasskey && primaryUser && (
        <PasskeyModal 
          correctPasskey={primaryUser.passkey}
          onSuccess={onPasskeySuccess} 
          onClose={() => setShowPasskey(false)} 
        />
      )}

      {showVaultContents && isUnlocked && (
        <VaultContentsModal 
          user={primaryUser}
          onClose={() => setShowVaultContents(false)}
        />
      )}

      {showRegistration && (
        <RegistrationModal onRegister={handlePrimaryRegistration} />
      )}

      {/* Notifications */}
      {notification && (
        <div className="fixed top-6 right-6 z-[110] animate-bounce">
          <div className={`flex items-center gap-3 px-6 py-4 rounded-2xl glass border shadow-2xl ${notification.type === 'error' ? 'border-rose-500/50 text-rose-400 bg-rose-500/10' : 'border-sky-500/50 text-sky-400 bg-sky-500/10'}`}>
            <i className={`fa-solid ${notification.type === 'error' ? 'fa-circle-exclamation' : 'fa-bell'}`}></i>
            <span className="font-bold">{notification.message}</span>
            <button onClick={() => setNotification(null)} className="ml-4 opacity-50 hover:opacity-100">
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
        </div>
      )}

      <div className="fixed bottom-4 right-4 z-50">
        <div className={`flex items-center gap-3 px-4 py-2 rounded-full glass border ${driveState.isIsolated ? 'border-emerald-500/50 text-emerald-400' : 'border-rose-500/50 text-rose-400'}`}>
          <div className={`w-2 h-2 rounded-full animate-pulse ${driveState.isIsolated ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
          <span className="text-xs font-bold uppercase tracking-widest mono">
            {driveState.isIsolated ? 'Network Isolated' : 'Unsecured Connection'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default App;
