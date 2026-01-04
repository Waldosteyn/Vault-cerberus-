
import React, { useState } from 'react';
import { DriveState } from '../types';

interface SettingsProps {
  driveState: DriveState;
  setDriveState: React.Dispatch<React.SetStateAction<DriveState>>;
  onKeyChange: () => void;
}

const Settings: React.FC<SettingsProps> = ({ driveState, setDriveState, onKeyChange }) => {
  const [showKeyRotate, setShowKeyRotate] = useState(false);
  const [keyForm, setKeyForm] = useState({ old: '', new: '', confirm: '' });

  const handleKeyRotate = (e: React.FormEvent) => {
    e.preventDefault();
    if (keyForm.new !== keyForm.confirm) return alert("New passkeys do not match");
    if (keyForm.new.length !== 6) return alert("Must be 6 digits");
    
    // In a real app, verify 'old' and update DB/LocalStore
    onKeyChange();
    setShowKeyRotate(false);
    setKeyForm({ old: '', new: '', confirm: '' });
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Protocol Configuration</h2>
          <p className="text-sm text-slate-500">Tune the Cerberus security engine parameters.</p>
        </div>
        <button 
          onClick={() => setShowKeyRotate(true)}
          className="px-4 py-2 bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500/20 rounded-lg text-sm font-bold flex items-center gap-2"
        >
          <i className="fa-solid fa-key"></i>
          Rotate Passkey
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Hardware & Isolation</h3>
          <div className="glass p-6 rounded-2xl border-slate-800 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold">Air-Gap Mode</p>
                <p className="text-xs text-slate-500">Terminate all outbound connections when vault is open.</p>
              </div>
              <button 
                onClick={() => setDriveState(prev => ({ ...prev, isIsolated: !prev.isIsolated }))}
                className={`w-12 h-6 rounded-full transition-colors relative ${driveState.isIsolated ? 'bg-sky-500' : 'bg-slate-700'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${driveState.isIsolated ? 'right-1' : 'left-1'}`}></div>
              </button>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold">USB Auto-Eject</p>
                <p className="text-xs text-slate-500">Unmount drive instantly if passkey is failed 3 times.</p>
              </div>
              <button className="w-12 h-6 rounded-full bg-sky-500 relative">
                <div className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full"></div>
              </button>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Security Policies</h3>
          <div className="glass p-6 rounded-2xl border-slate-800 space-y-6">
             <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold">Weekly Rotation Reminder</p>
                  <p className="text-xs text-slate-500">Notify users to change keys every 7 days.</p>
                </div>
                <button className="w-12 h-6 rounded-full bg-sky-500 relative">
                  <div className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full"></div>
                </button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold">Multi-Admin Approval</p>
                  <p className="text-xs text-slate-500">Require 2nd admin for bulk data deletion.</p>
                </div>
                <button className="w-12 h-6 rounded-full bg-slate-700 relative">
                  <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full"></div>
                </button>
              </div>
          </div>
        </section>
      </div>

      {showKeyRotate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="glass w-full max-w-sm rounded-3xl p-8 border-rose-500/20 shadow-2xl shadow-rose-500/5">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-rose-400">
              <i className="fa-solid fa-rotate"></i>
              Key Rotation Protocol
            </h3>
            <form onSubmit={handleKeyRotate} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Current Passkey</label>
                <input 
                  required
                  type="password"
                  maxLength={6}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 outline-none focus:border-rose-500 font-mono text-center tracking-widest"
                  value={keyForm.old}
                  onChange={e => setKeyForm({...keyForm, old: e.target.value.replace(/\D/g, '')})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">New 6-Digit Passkey</label>
                <input 
                  required
                  type="password"
                  maxLength={6}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 outline-none focus:border-rose-500 font-mono text-center tracking-widest"
                  value={keyForm.new}
                  onChange={e => setKeyForm({...keyForm, new: e.target.value.replace(/\D/g, '')})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Confirm New Passkey</label>
                <input 
                  required
                  type="password"
                  maxLength={6}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 outline-none focus:border-rose-500 font-mono text-center tracking-widest"
                  value={keyForm.confirm}
                  onChange={e => setKeyForm({...keyForm, confirm: e.target.value.replace(/\D/g, '')})}
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setShowKeyRotate(false)} className="flex-1 p-3 rounded-xl border border-slate-700 font-bold text-sm uppercase">Abort</button>
                <button type="submit" className="flex-1 p-3 rounded-xl bg-rose-500 text-slate-950 font-bold text-sm uppercase">Commit Change</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;
