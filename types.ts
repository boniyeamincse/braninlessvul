
export type ScanStatus = 'idle' | 'running' | 'completed' | 'failed';
export type ScanType = 'Quick' | 'Full' | 'Stealth' | 'Custom';
export type Severity = 'Critical' | 'High' | 'Medium' | 'Low';

export interface Target {
  id: string;
  ip: string;
  domain?: string;
  os?: string;
  status: 'online' | 'offline';
  lastScanned: string;
}

export interface ScanResult {
  id: string;
  targetId: string;
  type: string;
  startTime: string;
  endTime?: string;
  status: ScanStatus;
  vulnerabilitiesFound: number;
}

export interface Vulnerability {
  id: string;
  targetId: string;
  name: string;
  severity: Severity;
  cve?: string;
  description: string;
  status: 'open' | 'exploited' | 'mitigated';
}

export interface TerminalLine {
  text: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'input';
  timestamp: string;
}

export interface ScanOptions {
  osDetection: boolean;
  versionScan: boolean;
}

export interface ScanRequest {
  target: string;
  scanType: ScanType;
  options: ScanOptions;
}

export interface ScanProgress {
  progress: number;
  status: ScanStatus;
  message: string;
}

export interface Service {
  port: number;
  name: string;
  state: string;
  version?: string;
}

export interface WebEnumerationResult {
  url: string;
  status: number;
  title: string;
  contentLength: number;
}

export interface SMBResult {
  share: string;
  permissions: string;
  comment: string;
}

export interface FTPResult {
  file: string;
  size: number;
  permissions: string;
  modified: string;
}

export interface SSHResult {
  key: string;
  type: string;
  fingerprint: string;
}

// Exploitation types
export interface Exploit {
  id: string;
  name: string;
  description: string;
  module: string;
  severity: Severity;
  payloadOptions: PayloadOption[];
}

export interface PayloadOption {
  name: string;
  value: string;
  type: 'string' | 'number' | 'boolean';
  required: boolean;
}

export interface ExecutionLog {
  id: string;
  text: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'input';
  timestamp: string;
}

export type ReportType = 'Executive' | 'Technical';
export type ExportFormat = 'PDF' | 'HTML' | 'JSON';

export interface Report {
  id: string;
  scanId: string;
  type: ReportType;
  generatedAt: string;
  content: string;
}
