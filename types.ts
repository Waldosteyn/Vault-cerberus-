
export enum VaultView {
  DASHBOARD = 'DASHBOARD',
  EXPLORER = 'EXPLORER',
  ADMIN = 'ADMIN',
  LOGS = 'LOGS',
  SETTINGS = 'SETTINGS'
}

export type Permission = 'READ' | 'WRITE' | 'COPY' | 'PASTE';

export interface CerberusUser {
  id: string;
  name: string;
  role: 'PRIMARY' | 'ADMIN' | 'USER';
  status: 'ACTIVE' | 'REVOKED';
  permissions: Permission[];
  lastPasswordChange: string; // ISO string
  passkey: string; // 6-digit numeric string
}

export interface SecurityLog {
  id: string;
  timestamp: string;
  action: string;
  status: 'SUCCESS' | 'WARNING' | 'CRITICAL';
  user: string;
}

export interface VaultFile {
  id: string;
  name: string;
  size: string;
  type: string;
  lastModified: string;
  encrypted: boolean;
}

export interface DriveState {
  isConnected: boolean;
  isMounted: boolean;
  isIsolated: boolean;
  encryptionLevel: 'AES-256' | 'XTS-AES';
  storageUsed: number;
  storageTotal: number;
}
