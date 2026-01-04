
import React, { useState } from 'react';
import { VaultFile, CerberusUser } from '../types';
import CerberusLogo from './CerberusLogo';

interface VaultContentsModalProps {
  user: CerberusUser | null;
  onClose: () => void;
}

const VaultContentsModal: React.FC<VaultContentsModalProps> = ({ user, onClose }) => {
  const [files] = useState<VaultFile[]>([
    { id: '1', name: 'Identity_Backup.cerb', size: '1.2 MB', type: 'Encrypted Container', lastModified: '2023-10-24 14:20', encrypted: true },
    { id: '2', name: 'Private_Key_Archive.tar.gz', size: '256 KB', type: 'Archive', lastModified: '2023-11-01 09:15', encrypted: true },
    { id: '3', name: 'Financial_Ledger_2024.xlsx', size: '4.5 MB', type: 'Document', lastModified: '2024-01-12 16:45', encrypted: true },
    { id: '4', name: 'Passport_Scan.png', size: '15.2 MB', type: 'Image', lastModified: '2023-08-30 11:10', encrypted: true },
    { id: '5', name: 'Vault_System_Logs.txt', size: '84 KB', type: 'System', lastModified: 'Today 08:30', encrypted: true },
  ]);

  const hasWritePermission = user?.permissions.includes('WRITE');
  const hasCopyPastePermission = user?.permissions.includes('COPY') || user?.permissions.includes('PASTE');

  const handleAddData = () => {
    if (!hasWritePermission) {
      alert("Access Denied: You do not have 'WRITE' permissions to add data to this vault.");
      return;
    }
    // Simulate opening OS file explorer
    const input = document.createElement('input');
    input.type = 'file';
    input.onchange = () => {
      alert("Transfer Protocol Initiated. Encrypting selected data into Cerberus partition...");
    };
    input.click();
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-6 bg-slate-950/95 backdrop-blur-xl">
      <div className="glass w-full max-w-5xl h-[80vh] rounded-[3rem] border-sky-500/20 shadow-[0_0_100px_rgba(14,165,233,0.15)] flex flex-col overflow-hidden relative">
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
           <CerberusLogo className="w-96 h-96 text-sky-400" />
        </div>

        {/* Header */}
        <div className="p-10 border-b border-slate-800 flex justify-between items-center relative z-10">
          <div className="flex items-center gap-6">
            <div className="p-4 bg-sky-500/10 rounded-2xl border border-sky-500/30">
              <i className="fa-solid fa-vault text-3xl text-sky-500"></i>
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Vault Secure Partition</h2>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <p className="text-sm text-slate-400 mono uppercase tracking-widest">Connected via Cerberus Protocol v9.4</p>
              </div>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-12 h-12 rounded-full glass border-slate-700 hover:bg-rose-500/20 hover:text-rose-400 transition-all flex items-center justify-center"
          >
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>

        {/* File List Area */}
        <div className="flex-1 overflow-y-auto p-10 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {files.map(file => (
              <div 
                key={file.id} 
                className="glass group p-6 rounded-3xl border-slate-800 hover:border-sky-500/40 hover:bg-sky-500/5 transition-all cursor-pointer relative overflow-hidden"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-slate-800 group-hover:bg-sky-500/20 group-hover:text-sky-400 transition-colors">
                    <i className={`fa-solid ${file.type === 'Image' ? 'fa-file-image' : file.type === 'Archive' ? 'fa-file-zipper' : 'fa-file-shield'} text-2xl`}></i>
                  </div>
                  <div className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-md uppercase tracking-widest">
                    Encrypted
                  </div>
                </div>
                <h4 className="font-bold text-slate-100 mb-1 truncate">{file.name}</h4>
                <p className="text-xs text-slate-500 mb-4">{file.size} • {file.type}</p>
                <div className="flex justify-between items-center pt-4 border-t border-slate-800/50">
                   <span className="text-[10px] mono text-slate-600 uppercase">Modified: {file.lastModified}</span>
                   <button 
                    disabled={!hasCopyPastePermission}
                    className="text-slate-500 hover:text-sky-400 disabled:opacity-30"
                   >
                     <i className="fa-solid fa-ellipsis-vertical"></i>
                   </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-10 border-t border-slate-800 bg-slate-900/40 backdrop-blur-md relative z-10">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Authorized Access</span>
                <span className="text-sm font-bold text-sky-400">{user?.name} ({user?.role})</span>
              </div>
              <div className="h-8 w-px bg-slate-800"></div>
              <div className="flex gap-2">
                {user?.permissions.map(p => (
                  <span key={p} className="text-[9px] font-bold px-2 py-0.5 rounded-full border border-sky-500/20 text-sky-500 uppercase tracking-tighter">
                    {p}
                  </span>
                ))}
              </div>
            </div>
            
            <button 
              onClick={handleAddData}
              className={`px-8 py-4 rounded-2xl font-bold flex items-center gap-3 transition-all shadow-xl ${
                hasWritePermission 
                  ? 'bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-sky-500/20 active:scale-95' 
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
              }`}
            >
              <i className="fa-solid fa-plus-circle text-lg"></i>
              ADD DOCUMENTS / DATA
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VaultContentsModal;
