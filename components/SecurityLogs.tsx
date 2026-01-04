
import React from 'react';
import { SecurityLog } from '../types';

const SecurityLogs: React.FC = () => {
  const logs: SecurityLog[] = [
    { id: '1', timestamp: '2024-05-20 14:02:11', action: 'Vault Isolation Protocol Engaged', status: 'SUCCESS', user: 'SYSTEM' },
    { id: '2', timestamp: '2024-05-20 13:45:00', action: 'Admin Session Started', status: 'SUCCESS', user: 'John_Doe' },
    { id: '3', timestamp: '2024-05-20 11:12:05', action: 'Invalid Passkey Attempt (Remote IP Blocked)', status: 'CRITICAL', user: 'UNKNOWN' },
    { id: '4', timestamp: '2024-05-20 09:30:12', action: 'Encryption Key Rotation Initiated', status: 'WARNING', user: 'SYSTEM' },
    { id: '5', timestamp: '2024-05-19 18:00:00', action: 'Vault Automatic Lockdown', status: 'SUCCESS', user: 'SYSTEM' },
    { id: '6', timestamp: '2024-05-19 15:20:44', action: 'File Decryption: Identity_Backup.cerb', status: 'SUCCESS', user: 'John_Doe' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">System Audit Logs</h2>
          <p className="text-sm text-slate-500">Immutable record of all Cerberus protocol activity.</p>
        </div>
        <div className="flex gap-2">
           <button className="px-4 py-2 glass border-slate-700 text-sm hover:bg-slate-800 transition-colors rounded-lg flex items-center gap-2">
            <i className="fa-solid fa-download"></i>
            Export Logs
          </button>
          <button className="px-4 py-2 glass border-slate-700 text-sm hover:bg-slate-800 transition-colors rounded-lg flex items-center gap-2">
            <i className="fa-solid fa-filter"></i>
            Filter
          </button>
        </div>
      </div>

      <div className="glass rounded-2xl border-slate-800 overflow-hidden flex flex-col h-[calc(100vh-12rem)]">
        <div className="overflow-y-auto">
          {logs.map((log, idx) => (
            <div 
              key={log.id} 
              className={`p-4 flex items-center border-b border-slate-800/50 hover:bg-slate-800/20 transition-colors ${idx % 2 === 0 ? 'bg-slate-900/20' : ''}`}
            >
              <div className="w-12 flex justify-center">
                {log.status === 'SUCCESS' && <i className="fa-solid fa-circle-check text-emerald-500"></i>}
                {log.status === 'WARNING' && <i className="fa-solid fa-triangle-exclamation text-amber-500"></i>}
                {log.status === 'CRITICAL' && <i className="fa-solid fa-circle-xmark text-rose-500"></i>}
              </div>
              <div className="w-48 text-xs mono text-slate-500">{log.timestamp}</div>
              <div className="flex-1 text-sm font-medium">{log.action}</div>
              <div className="w-32 text-xs font-bold text-sky-400 text-right uppercase tracking-widest">{log.user}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SecurityLogs;
