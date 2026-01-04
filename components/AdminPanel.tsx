
import React, { useState } from 'react';
import { CerberusUser, Permission } from '../types';

interface AdminPanelProps {
  isPrimary: boolean;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ isPrimary }) => {
  // Added required passkey to initial user state to satisfy CerberusUser interface
  const [users, setUsers] = useState<CerberusUser[]>([
    { id: '1', name: 'John Doe', role: 'PRIMARY', status: 'ACTIVE', permissions: ['READ', 'WRITE', 'COPY', 'PASTE'], lastPasswordChange: new Date().toISOString(), passkey: '123456' },
    { id: '2', name: 'Jane Smith', role: 'ADMIN', status: 'ACTIVE', permissions: ['READ', 'WRITE'], lastPasswordChange: new Date().toISOString(), passkey: '000000' },
  ]);

  const [showAddUser, setShowAddUser] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    role: 'USER' as 'ADMIN' | 'USER',
    permissions: [] as Permission[]
  });

  const availablePermissions: Permission[] = ['READ', 'WRITE', 'COPY', 'PASTE'];

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    // Added required passkey property to created object to fix TypeScript error
    const created: CerberusUser = {
      id: Math.random().toString(36).substr(2, 9),
      name: newUser.name,
      role: newUser.role,
      status: 'ACTIVE',
      permissions: newUser.permissions,
      lastPasswordChange: new Date().toISOString(),
      passkey: '000000' // Default initialization passkey for provisioned users
    };
    setUsers([...users, created]);
    setShowAddUser(false);
    setNewUser({ name: '', role: 'USER', permissions: [] });
  };

  const togglePermission = (perm: Permission) => {
    setNewUser(prev => ({
      ...prev,
      permissions: prev.permissions.includes(perm) 
        ? prev.permissions.filter(p => p !== perm) 
        : [...prev.permissions, perm]
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Admin Terminal</h2>
          <p className="text-sm text-slate-500">Manage protocol-level identities and granular access control.</p>
        </div>
        {isPrimary && (
          <button 
            onClick={() => setShowAddUser(true)}
            className="px-4 py-2 bg-sky-500 text-slate-950 hover:bg-sky-400 rounded-lg text-sm font-bold flex items-center gap-2 shadow-lg shadow-sky-500/20"
          >
            <i className="fa-solid fa-user-plus"></i>
            Register Secondary User
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass p-6 rounded-2xl border-slate-800 text-center">
          <p className="text-xs uppercase tracking-widest text-slate-500 mb-1">Total Identities</p>
          <p className="text-3xl font-bold text- sky-400">{users.length}</p>
        </div>
        {/* Statistics tiles... */}
      </div>

      <div className="glass rounded-2xl border-slate-800 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-900/50 border-b border-slate-800 text-xs text-slate-500 font-bold uppercase tracking-widest">
            <tr>
              <th className="px-6 py-4">Identity</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Permissions</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {users.map(user => (
              <tr key={user.id} className="hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-slate-900 ${user.role === 'PRIMARY' ? 'bg-sky-500' : 'bg-slate-700 text-slate-100'}`}>
                    {user.name.charAt(0)}
                  </div>
                  <span className="font-medium">{user.name}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] px-2 py-1 rounded border font-bold ${
                    user.role === 'PRIMARY' ? 'border-sky-500/30 text-sky-400 bg-sky-500/5' : 'border-slate-700 text-slate-400 bg-slate-800'
                  }`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${user.status === 'ACTIVE' ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
                    <span className="text-sm">{user.status}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-1 flex-wrap">
                    {user.permissions.map(p => (
                      <span key={p} className="text-[10px] bg-sky-500/10 border border-sky-500/20 px-1.5 py-0.5 rounded text-sky-400 font-mono uppercase">{p}</span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-slate-500 hover:text-sky-400 transition-colors mr-3"><i className="fa-solid fa-pen-to-square"></i></button>
                  {user.role !== 'PRIMARY' && <button className="text-slate-500 hover:text-rose-400 transition-colors"><i className="fa-solid fa-user-xmark"></i></button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAddUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="glass w-full max-w-md rounded-3xl p-8 border-slate-700">
            <h3 className="text-xl font-bold mb-6">Provision New User</h3>
            <form onSubmit={handleAddUser} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Display Name</label>
                <input 
                  required
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 outline-none focus:border-sky-500"
                  value={newUser.name}
                  onChange={e => setNewUser({...newUser, name: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Identity Role</label>
                <select 
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 outline-none focus:border-sky-500"
                  value={newUser.role}
                  onChange={e => setNewUser({...newUser, role: e.target.value as any})}
                >
                  <option value="USER">Standard User</option>
                  <option value="ADMIN">Secondary Admin</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Vault Permissions</label>
                <div className="grid grid-cols-2 gap-2">
                  {availablePermissions.map(p => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => togglePermission(p)}
                      className={`text-xs font-bold p-2 rounded-lg border transition-all ${
                        newUser.permissions.includes(p) 
                          ? 'bg-sky-500/20 border-sky-500 text-sky-400' 
                          : 'bg-slate-900 border-slate-700 text-slate-500'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setShowAddUser(false)} className="flex-1 p-3 rounded-xl border border-slate-700 font-bold text-sm">CANCEL</button>
                <button type="submit" className="flex-1 p-3 rounded-xl bg-sky-500 text-slate-950 font-bold text-sm">PROVISION</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
