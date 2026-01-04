
import React from 'react';
import { VaultView, CerberusUser } from '../types';
import CerberusLogo from './CerberusLogo';

interface SidebarProps {
  currentView: VaultView;
  setCurrentView: (view: VaultView) => void;
  isUnlocked: boolean;
  user: CerberusUser | null;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, isUnlocked, user }) => {
  const navItems = [
    { id: VaultView.DASHBOARD, label: 'Control Center', icon: 'fa-gauge-high' },
    { id: VaultView.EXPLORER, label: 'The Vault', icon: 'fa-vault', locked: !isUnlocked },
    { id: VaultView.ADMIN, label: 'Admin Terminal', icon: 'fa-user-shield' },
    { id: VaultView.LOGS, label: 'Audit Logs', icon: 'fa-list-check' },
    { id: VaultView.SETTINGS, label: 'Protocol Settings', icon: 'fa-sliders' },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col z-40">
      <div className="p-6 flex items-center gap-3">
        <CerberusLogo className="w-10 h-10 text-sky-500" />
        <div className="flex flex-col">
          <span className="text-xl font-bold tracking-tighter text-sky-400">CERBERUS</span>
          <span className="text-[10px] mono tracking-[0.2em] text-slate-500 uppercase">Vault Protocol</span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group relative ${
              currentView === item.id 
                ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' 
                : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
            }`}
          >
            <i className={`fa-solid ${item.icon} w-5 text-center`}></i>
            <span className="font-medium">{item.label}</span>
            {item.locked && (
              <i className="fa-solid fa-lock text-[10px] text-rose-500/50 absolute right-3"></i>
            )}
            {currentView === item.id && (
              <div className="absolute left-0 w-1 h-6 bg-sky-500 rounded-r-full shadow-[0_0_10px_#0ea5e9]"></div>
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="glass p-3 rounded-xl flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-sky-500 flex items-center justify-center font-bold text-slate-900">
            {user?.name.charAt(0) || '?'}
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-xs font-bold truncate">{user?.name || 'INITIALIZING...'}</span>
            <span className="text-[10px] mono text-sky-400 truncate uppercase tracking-tighter">
              {user?.role || 'SYSTEM'} AUTHORITY
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
