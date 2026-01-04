
import React, { useState } from 'react';
import { CerberusUser } from '../types';
import CerberusLogo from './CerberusLogo';

interface RegistrationModalProps {
  onRegister: (user: CerberusUser) => void;
}

const RegistrationModal: React.FC<RegistrationModalProps> = ({ onRegister }) => {
  const [formData, setFormData] = useState({
    name: '',
    passkey: '',
    confirmPasskey: ''
  });
  const [step, setStep] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.passkey !== formData.confirmPasskey) return alert("Passkeys do not match");
    if (formData.passkey.length !== 6) return alert("Passkey must be 6 digits");

    const newUser: CerberusUser = {
      id: '0',
      name: formData.name,
      role: 'PRIMARY',
      status: 'ACTIVE',
      permissions: ['READ', 'WRITE', 'COPY', 'PASTE'],
      lastPasswordChange: new Date().toISOString(),
      passkey: formData.passkey
    };
    onRegister(newUser);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950 backdrop-blur-xl">
      <div className="glass w-full max-w-lg rounded-[2.5rem] border-sky-500/20 shadow-[0_0_50px_rgba(14,165,233,0.1)] p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
           <CerberusLogo className="w-64 h-64 text-sky-400" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-8">
            <CerberusLogo className="w-12 h-12 text-sky-500" />
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Setup Cerberus</h2>
              <p className="text-slate-400">Initialize Primary Security Identity</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {step === 1 ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Full Name</label>
                  <input 
                    required
                    autoFocus
                    type="text" 
                    placeholder="Enter your name"
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 outline-none focus:border-sky-500 transition-all"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <button 
                  type="button"
                  onClick={() => formData.name && setStep(2)}
                  className="w-full bg-sky-500 text-slate-950 font-bold p-4 rounded-xl shadow-lg shadow-sky-500/20 active:scale-95 transition-all"
                >
                  NEXT PROTOCOL
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Set 6-Digit Passkey</label>
                  <input 
                    required
                    autoFocus
                    type="password" 
                    maxLength={6}
                    placeholder="••••••"
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 text-center text-3xl tracking-[1em] outline-none focus:border-sky-500 transition-all font-mono"
                    value={formData.passkey}
                    onChange={e => setFormData({...formData, passkey: e.target.value.replace(/\D/g, '')})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Confirm Passkey</label>
                  <input 
                    required
                    type="password" 
                    maxLength={6}
                    placeholder="••••••"
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 text-center text-3xl tracking-[1em] outline-none focus:border-sky-500 transition-all font-mono"
                    value={formData.confirmPasskey}
                    onChange={e => setFormData({...formData, confirmPasskey: e.target.value.replace(/\D/g, '')})}
                  />
                </div>
                <div className="flex gap-4">
                  <button 
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 bg-slate-800 text-slate-400 font-bold p-4 rounded-xl border border-slate-700 active:scale-95 transition-all"
                  >
                    BACK
                  </button>
                  <button 
                    type="submit"
                    className="flex-[2] bg-emerald-500 text-slate-950 font-bold p-4 rounded-xl shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
                  >
                    FINALIZE VAULT
                  </button>
                </div>
              </div>
            )}
          </form>

          <div className="mt-8 flex gap-2">
             {[1, 2].map(i => (
               <div key={i} className={`h-1 flex-1 rounded-full ${step === i ? 'bg-sky-500' : 'bg-slate-800'}`}></div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationModal;
