
import React, { useState } from 'react';
import { VaultFile } from '../types';

const Explorer: React.FC = () => {
  const [files] = useState<VaultFile[]>([
    { id: '1', name: 'Identity_Backup.cerb', size: '1.2 MB', type: 'Encrypted Container', lastModified: '2023-10-24 14:20', encrypted: true },
    { id: '2', name: 'Private_Key_Archive.tar.gz', size: '256 KB', type: 'Archive', lastModified: '2023-11-01 09:15', encrypted: true },
    { id: '3', name: 'Financial_Ledger_2024.xlsx', size: '4.5 MB', type: 'Document', lastModified: '2024-01-12 16:45', encrypted: true },
    { id: '4', name: 'Passport_Scan.png', size: '15.2 MB', type: 'Image', lastModified: '2023-08-30 11:10', encrypted: true },
    { id: '5', name: 'Vault_System_Logs.txt', size: '84 KB', type: 'System', lastModified: 'Today 08:30', encrypted: true },
  ]);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Secure Vault Storage</h2>
          <p className="text-sm text-slate-500">Root / Internal_Storage / Secure_Partition</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 glass border-slate-700 hover:bg-slate-800 transition-colors rounded-lg text-sm">
            <i className="fa-solid fa-folder-plus text-sky-500"></i>
            New Folder
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-sky-500 text-slate-950 hover:bg-sky-400 font-bold rounded-lg text-sm shadow-lg shadow-sky-500/20">
            <i className="fa-solid fa-upload"></i>
            Import Data
          </button>
        </div>
      </div>

      <div className="glass flex-1 rounded-2xl border-slate-800 overflow-hidden flex flex-col">
        {/* Table Header */}
        <div className="grid grid-cols-12 px-6 py-4 bg-slate-900/50 border-b border-slate-800 text-xs font-bold text-slate-500 uppercase tracking-widest">
          <div className="col-span-6">File Name</div>
          <div className="col-span-2">Size</div>
          <div className="col-span-2">Modified</div>
          <div className="col-span-2 text-right">Status</div>
        </div>

        {/* File List */}
        <div className="flex-1 overflow-y-auto">
          {files.map(file => (
            <div 
              key={file.id}
              onClick={() => toggleSelect(file.id)}
              className={`grid grid-cols-12 px-6 py-4 items-center hover:bg-sky-500/5 cursor-pointer border-b border-slate-800/50 transition-colors group ${selectedIds.includes(file.id) ? 'bg-sky-500/10' : ''}`}
            >
              <div className="col-span-6 flex items-center gap-4">
                <input 
                  type="checkbox" 
                  checked={selectedIds.includes(file.id)}
                  onChange={() => {}} 
                  className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-sky-500 focus:ring-sky-500"
                />
                <i className={`fa-solid ${file.type === 'Image' ? 'fa-file-image' : 'fa-file-shield'} text-lg ${selectedIds.includes(file.id) ? 'text-sky-400' : 'text-slate-500 group-hover:text-sky-400'}`}></i>
                <span className="font-medium">{file.name}</span>
              </div>
              <div className="col-span-2 text-sm text-slate-400 font-mono">{file.size}</div>
              <div className="col-span-2 text-sm text-slate-400">{file.lastModified}</div>
              <div className="col-span-2 text-right">
                <span className="text-[10px] px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded border border-emerald-500/20 font-bold uppercase tracking-wider">
                  Encrypted
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer info */}
        <div className="px-6 py-3 bg-slate-900/80 border-t border-slate-800 flex justify-between items-center text-xs text-slate-500">
          <div>{files.length} items total • {selectedIds.length} items selected</div>
          <div className="flex gap-4">
            <button className="hover:text-sky-400 transition-colors flex items-center gap-2">
              <i className="fa-solid fa-download"></i> Download Selected
            </button>
            <button className="hover:text-rose-400 transition-colors flex items-center gap-2">
              <i className="fa-solid fa-trash-can"></i> Destroy Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explorer;
