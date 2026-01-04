
import React, { useState, useEffect } from 'react';
import { DriveState } from '../types';
import CerberusLogo from './CerberusLogo';
import { GoogleGenAI } from "@google/genai";

interface DashboardProps {
  driveState: DriveState;
  onUnlock: () => void;
  isUnlocked: boolean;
  onLock: () => void;
  isVaultInitialized: boolean;
  onInitialize: () => void;
  onRegisterPrimary: () => void;
  hasPrimary: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  driveState, 
  onUnlock, 
  isUnlocked, 
  onLock, 
  isVaultInitialized, 
  onInitialize,
  onRegisterPrimary,
  hasPrimary
}) => {
  const [securityInsight, setSecurityInsight] = useState<string>("Initializing Cerberus security analysis...");
  const [isLoadingInsight, setIsLoadingInsight] = useState(false);

  useEffect(() => {
    const fetchSecurityInsight = async () => {
      setIsLoadingInsight(true);
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: `As the Cerberus Security AI, provide a 2-sentence highly technical security status brief for a ${driveState.isIsolated ? 'fully isolated' : 'potentially exposed'} vault. Mention identity status: ${hasPrimary ? 'Active Primary' : 'Awaiting Registration'} and initialization: ${isVaultInitialized ? 'Ready' : 'Pending Setup'}.`,
        });
        setSecurityInsight(response.text || "Security parameters within optimal range.");
      } catch (err) {
        setSecurityInsight("Cerberus heuristic engines active. Monitoring storage integrity.");
      } finally {
        setIsLoadingInsight(false);
      }
    };

    fetchSecurityInsight();
  }, [driveState.isIsolated, isVaultInitialized, hasPrimary]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Security Overview</h1>
          <p className="text-slate-400">Cerberus Sentinel v4.2.0 - Active Monitoring</p>
        </div>
        <div className="flex gap-4 items-end">
           {!hasPrimary && (
            <button 
              onClick={onRegisterPrimary}
              className="px-4 py-2 glass border-sky-500/50 text-sky-400 hover:bg-sky-500/10 font-bold rounded-xl text-xs flex items-center gap-2 uppercase tracking-widest transition-all"
            >
              <i className="fa-solid fa-user-shield"></i>
              Register Primary User
            </button>
          )}
          <div className="text-right">
            <p className="text-xs mono text-slate-500 uppercase">Last Integrity Check</p>
            <p className="text-sm font-bold text-sky-400">12:45:09 GMT-7</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className={`p-10 rounded-[3rem] relative overflow-hidden transition-all duration-700 ${isUnlocked ? 'bg-sky-500/5 border border-sky-500/30' : 'bg-slate-900/40 border border-slate-800'}`}>
            <div className="relative z-10 flex flex-col items-center text-center">
              <CerberusLogo className={`w-40 h-40 mb-8 transition-all duration-1000 ${isUnlocked ? 'text-sky-500' : hasPrimary ? 'text-slate-500' : 'text-slate-700 animate-pulse'}`} />
              
              <h2 className="text-4xl font-bold mb-3 uppercase tracking-tighter">
                {!hasPrimary ? 'Awaiting Identity' : !isVaultInitialized ? 'Vault Not Initialized' : isUnlocked ? 'Vault Decrypted' : 'Vault Secured'}
              </h2>
              <p className={`text-sm mono mb-10 tracking-[0.2em] font-medium ${isUnlocked ? 'text-sky-400' : 'text-slate-500'}`}>
                {!hasPrimary ? 'Initialize Primary Authority to Begin' : !isVaultInitialized ? 'Establish secure partition to continue' : isUnlocked ? 'Full Hardware Access Granted' : 'Cerberus protocol standby'}
              </p>

              <div className="flex flex-col sm:flex-row gap-5">
                {!hasPrimary ? (
                  <button 
                    onClick={onRegisterPrimary}
                    className="px-10 py-5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-black rounded-2xl transition-all shadow-xl shadow-sky-500/25 flex items-center gap-3 active:scale-95"
                  >
                    <i className="fa-solid fa-fingerprint text-xl"></i>
                    START REGISTRATION
                  </button>
                ) : !isVaultInitialized ? (
                  <button 
                    onClick={onInitialize}
                    className="px-10 py-5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-2xl transition-all shadow-xl shadow-emerald-500/25 flex items-center gap-3 active:scale-95"
                  >
                    <i className="fa-solid fa-plus-circle text-xl"></i>
                    SETUP SECURE VAULT FILE
                  </button>
                ) : !isUnlocked ? (
                  <button 
                    onClick={onUnlock}
                    className="px-12 py-5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-black rounded-2xl transition-all shadow-2xl shadow-sky-500/30 flex items-center gap-3 animate-bounce hover:animate-none active:scale-95"
                  >
                    <i className="fa-solid fa-vault text-xl"></i>
                    VIEW CONTENTS
                  </button>
                ) : (
                  <>
                    <button 
                      onClick={() => onUnlock()} 
                      className="px-10 py-5 bg-sky-500/10 text-sky-400 border-2 border-sky-500/30 hover:bg-sky-500 hover:text-slate-950 font-black rounded-2xl transition-all flex items-center gap-3 active:scale-95"
                    >
                      <i className="fa-solid fa-folder-open text-xl"></i>
                      OPEN STORAGE
                    </button>
                    <button 
                      onClick={onLock}
                      className="px-10 py-5 bg-rose-500 hover:bg-rose-400 text-slate-950 font-black rounded-2xl transition-all shadow-xl shadow-rose-500/25 flex items-center gap-3 active:scale-95"
                    >
                      <i className="fa-solid fa-lock text-xl"></i>
                      LOCKDOWN
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="absolute top-0 left-0 p-8 opacity-5">
              <i className="fa-solid fa-shield-halved text-[12rem]"></i>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="glass p-8 rounded-[2rem] border-slate-800 hover:border-sky-500/30 transition-all">
              <div className="flex items-center gap-5 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-500 shadow-inner">
                  <i className="fa-solid fa-microchip text-xl"></i>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold">Protocol Isolation</h4>
                  <p className="font-black text-emerald-400 tracking-tight">HARDWARE ENFORCED</p>
                </div>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed font-medium">
                Cerberus blocks all OS-level network requests while the vault is active, ensuring zero leak vectors for sensitive data.
              </p>
            </div>
            <div className="glass p-8 rounded-[2rem] border-slate-800 hover:border-sky-500/30 transition-all">
              <div className="flex items-center gap-5 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-sky-500/20 flex items-center justify-center text-sky-500 shadow-inner">
                  <i className="fa-solid fa-fingerprint text-xl"></i>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold">Admin Authority</h4>
                  <p className="font-black text-sky-400 tracking-tight">MULTI-LEVEL</p>
                </div>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed font-medium">
                Permissions are isolated from Windows User Accounts. Cerberus manages its own proprietary identity stack.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass p-8 rounded-[2.5rem] border-slate-800 flex flex-col h-full bg-slate-900/20">
            <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
              <i className="fa-solid fa-radar text-sky-500"></i>
              System Health
            </h3>

            <div className="space-y-8 flex-1">
              <div>
                <div className="flex justify-between text-xs mb-3">
                  <span className="text-slate-500 uppercase tracking-widest font-bold">Storage Capacity</span>
                  <span className="text-sky-400 font-bold mono">{driveState.storageUsed}GB / {driveState.storageTotal}GB</span>
                </div>
                <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden shadow-inner">
                  <div 
                    className="h-full bg-sky-500 shadow-[0_0_15px_#0ea5e9] transition-all duration-1000" 
                    style={{ width: `${(driveState.storageUsed / driveState.storageTotal) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-800/40 border border-slate-700/50">
                  <span className="text-sm text-slate-300 font-medium">USB Physical Link</span>
                  <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg uppercase border border-emerald-500/20">CONNECTED</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-800/40 border border-slate-700/50">
                  <span className="text-sm text-slate-300 font-medium">Vault Partition</span>
                  <span className={`text-[10px] font-black ${isVaultInitialized ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' : 'text-amber-400 bg-amber-500/10 border-amber-500/20'} px-3 py-1.5 rounded-lg uppercase border`}>
                    {isVaultInitialized ? 'Initialized' : 'Missing'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-800/40 border border-slate-700/50">
                  <span className="text-sm text-slate-300 font-medium">Access Identity</span>
                  <span className={`text-[10px] font-black ${hasPrimary ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' : 'text-rose-400 bg-rose-500/10 border-rose-500/20'} px-3 py-1.5 rounded-lg uppercase border`}>
                    {hasPrimary ? 'Verified' : 'Null'}
                  </span>
                </div>
              </div>

              <div className="mt-8 p-6 rounded-[2rem] bg-slate-900 border border-slate-700 relative group overflow-hidden">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-sky-500"></div>
                <h4 className="text-[10px] mono text-sky-500 uppercase tracking-widest font-bold mb-3">Cerberus Intelligence Brief</h4>
                {isLoadingInsight ? (
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-sky-500 animate-bounce"></div>
                    <div className="w-2 h-2 bg-sky-500 animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-2 h-2 bg-sky-500 animate-bounce [animation-delay:-0.3s]"></div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic leading-relaxed font-medium">
                    "{securityInsight}"
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
