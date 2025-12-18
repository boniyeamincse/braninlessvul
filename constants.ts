
import { Target, Vulnerability, ScanResult } from './types';

export const MOCK_TARGETS: Target[] = [
  { id: '1', ip: '192.168.1.15', domain: 'dev.local', os: 'Ubuntu 22.04', status: 'online', lastScanned: '2024-05-20 14:30' },
  { id: '2', ip: '10.0.0.54', domain: 'db-prod.internal', os: 'Windows Server 2019', status: 'online', lastScanned: '2024-05-19 09:15' },
  { id: '3', ip: '172.16.5.101', domain: 'staging.app', os: 'CentOS 7', status: 'offline', lastScanned: '2024-05-18 21:00' },
];

export const MOCK_VULNERABILITIES: Vulnerability[] = [
  { id: 'v1', targetId: '1', name: 'Log4Shell (CVE-2021-44228)', severity: 'Critical', cve: 'CVE-2021-44228', description: 'RCE via Log4j logger.', status: 'open' },
  { id: 'v2', targetId: '2', name: 'BlueKeep (CVE-2019-0708)', severity: 'Critical', cve: 'CVE-2019-0708', description: 'RDP vulnerability allowing RCE.', status: 'open' },
  { id: 'v3', targetId: '1', name: 'Weak SSH Passwords', severity: 'High', description: 'Hydra found weak credentials for root user.', status: 'open' },
  { id: 'v4', targetId: '1', name: 'Outdated Apache Server', severity: 'Medium', cve: 'CVE-2023-1234', description: 'Version 2.4.49 has directory traversal flaws.', status: 'mitigated' },
];

export const MOCK_SCANS: ScanResult[] = [
  { id: 's1', targetId: '1', type: 'Full Scan', startTime: '2024-05-20 14:00', endTime: '2024-05-20 14:30', status: 'completed', vulnerabilitiesFound: 3 },
  { id: 's2', targetId: '2', type: 'Quick Scan', startTime: '2024-05-19 09:10', endTime: '2024-05-19 09:15', status: 'completed', vulnerabilitiesFound: 1 },
];
