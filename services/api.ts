import axios from 'axios';
import { Service, WebEnumerationResult, SMBResult, FTPResult, SSHResult, ScanRequest, ScanProgress, Vulnerability, Exploit, ExecutionLog, ScanResult, Report, ReportType, ExportFormat } from '../types';

const api = axios.create({
  baseURL: '/api',
});

// Request interceptor for token-based auth
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Enumeration APIs
export const getServices = async (): Promise<Service[]> => {
  const response = await api.get('/enumeration/services');
  return response.data;
};

export const getWebEnumeration = async (): Promise<WebEnumerationResult[]> => {
  const response = await api.get('/enumeration/web');
  return response.data;
};

export const getSMBEnumeration = async (): Promise<SMBResult[]> => {
  const response = await api.get('/enumeration/smb');
  return response.data;
};

export const getFTPEnumeration = async (): Promise<FTPResult[]> => {
  const response = await api.get('/enumeration/ftp');
  return response.data;
};

export const getSSHEnumeration = async (): Promise<SSHResult[]> => {
  const response = await api.get('/enumeration/ssh');
  return response.data;
};

// Scanning APIs
export const startScan = async (request: ScanRequest): Promise<{ scanId: string }> => {
  const response = await api.post('/scanning/start', request);
  return response.data;
};

export const getScanStatus = async (scanId: string): Promise<ScanProgress> => {
  const response = await api.get(`/scanning/status/${scanId}`);
  return response.data;
};

export const getScanResults = async (scanId: string): Promise<ScanResult> => {
  const response = await api.get(`/scanning/results/${scanId}`);
  return response.data;
};

export const connectScanWebSocket = (scanId: string, onMessage: (progress: ScanProgress) => void): WebSocket => {
  const ws = new WebSocket(`ws://${window.location.host}/api/scanning/progress/${scanId}`);
  ws.onmessage = (event) => {
    const progress: ScanProgress = JSON.parse(event.data);
    onMessage(progress);
  };
  return ws;
};

// Exploitation APIs
export const getVulnerabilities = async (): Promise<Vulnerability[]> => {
  const response = await api.get('/exploitation/vulnerabilities');
  return response.data;
};

export const getExploits = async (vulnId: string): Promise<Exploit[]> => {
  const response = await api.get(`/exploitation/exploits/${vulnId}`);
  return response.data;
};

export const executeExploit = async (exploitId: string, payload: Record<string, any>): Promise<ExecutionLog[]> => {
  const response = await api.post(`/exploitation/execute/${exploitId}`, payload);
  return response.data;
};

export const getExecutionLogs = async (exploitId: string): Promise<ExecutionLog[]> => {
  const response = await api.get(`/exploitation/logs/${exploitId}`);
  return response.data;
};

// Reporting APIs
export const getCompletedScans = async (): Promise<ScanResult[]> => {
  const response = await api.get('/reporting/scans/completed');
  return response.data;
};

export const generateReport = async (scanId: string, type: ReportType): Promise<Report> => {
  const response = await api.post('/reporting/generate', { scanId, type });
  return response.data;
};

export const exportReport = async (reportId: string, format: ExportFormat): Promise<Blob> => {
  const response = await api.get(`/reporting/export/${reportId}/${format}`, { responseType: 'blob' });
  return response.data;
};