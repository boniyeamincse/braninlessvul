import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Terminal as TerminalIcon,
  Globe,
  Shield,
  Cpu,
  CheckCircle2,
  AlertCircle,
  Clock,
  Loader2
} from 'lucide-react';
import Terminal from '../components/Terminal';
import { TerminalLine, ScanType, ScanOptions, ScanStatus, ScanProgress } from '../types';
import { startScan, connectScanWebSocket } from '../services/api';

const Scanning: React.FC = () => {
  const [target, setTarget] = useState('');
  const [scanType, setScanType] = useState<ScanType>('Quick');
  const [options, setOptions] = useState<ScanOptions>({ osDetection: false, versionScan: false });
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<ScanStatus>('idle');
  const [terminalLines, setTerminalLines] = useState<TerminalLine[]>([
    { text: 'Scanner Engine Initialized v2.4.0', type: 'info', timestamp: '14:20:01' },
    { text: 'Ready for target assignment...', type: 'info', timestamp: '14:20:02' },
  ]);
  const wsRef = useRef<WebSocket | null>(null);

  const addTerminalLine = (text: string, type: TerminalLine['type'] = 'info') => {
    setTerminalLines(prev => [...prev, {
      text,
      type,
      timestamp: new Date().toLocaleTimeString('en-GB', { hour12: false })
    }]);
  };

  const startScanHandler = async () => {
    if (!target || isScanning) return;

    setIsScanning(true);
    setStatus('running');
    setProgress(0);
    addTerminalLine(`Initiating ${scanType} scan on ${target}...`, 'input');

    try {
      const { scanId } = await startScan({ target, scanType, options });
      addTerminalLine(`Scan started with ID: ${scanId}`, 'info');

      // Connect WebSocket for live updates
      wsRef.current = connectScanWebSocket(scanId, (progressData: ScanProgress) => {
        setProgress(progressData.progress);
        setStatus(progressData.status);
        addTerminalLine(progressData.message, progressData.status === 'completed' ? 'success' : progressData.status === 'failed' ? 'error' : 'info');

        if (progressData.status === 'completed' || progressData.status === 'failed') {
          setIsScanning(false);
          wsRef.current?.close();
        }
      });
    } catch (error) {
      addTerminalLine(`Failed to start scan: ${error}`, 'error');
      setIsScanning(false);
      setStatus('failed');
    }
  };

  useEffect(() => {
    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  const getStatusIcon = () => {
    switch (status) {
      case 'idle': return <Clock size={16} className="text-slate-400" />;
      case 'running': return <Loader2 size={16} className="text-emerald-400 animate-spin" />;
      case 'completed': return <CheckCircle2 size={16} className="text-green-400" />;
      case 'failed': return <AlertCircle size={16} className="text-red-400" />;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'idle': return 'Ready';
      case 'running': return 'Scanning...';
      case 'completed': return 'Completed';
      case 'failed': return 'Failed';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-[#111112] p-6 rounded-2xl border border-[#1a1a1b]">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <Globe size={18} className="text-emerald-400" />
            Scanner Configuration
          </h3>

          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-500 uppercase font-mono block mb-2">Target (IP, Domain, CIDR)</label>
              <input
                type="text"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                placeholder="e.g. 192.168.1.1 or example.com"
                className="w-full bg-[#0a0a0b] border border-[#1a1a1b] rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-slate-700 font-mono"
              />
            </div>

            <div>
              <label className="text-xs text-slate-500 uppercase font-mono block mb-2">Scan Type</label>
              <select
                value={scanType}
                onChange={(e) => setScanType(e.target.value as ScanType)}
                className="w-full bg-[#0a0a0b] border border-[#1a1a1b] rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-all font-mono"
              >
                <option value="Quick">Quick</option>
                <option value="Full">Full</option>
                <option value="Stealth">Stealth</option>
                <option value="Custom">Custom</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs text-slate-500 uppercase font-mono block">Options</label>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="osDetection"
                  checked={options.osDetection}
                  onChange={(e) => setOptions(prev => ({ ...prev, osDetection: e.target.checked }))}
                  className="rounded border-[#1a1a1b] bg-[#0a0a0b] text-emerald-400 focus:ring-emerald-500"
                />
                <label htmlFor="osDetection" className="text-sm text-white">OS Detection</label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="versionScan"
                  checked={options.versionScan}
                  onChange={(e) => setOptions(prev => ({ ...prev, versionScan: e.target.checked }))}
                  className="rounded border-[#1a1a1b] bg-[#0a0a0b] text-emerald-400 focus:ring-emerald-500"
                />
                <label htmlFor="versionScan" className="text-sm text-white">Version Scan</label>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {getStatusIcon()}
                <span className="text-sm text-white">{getStatusText()}</span>
              </div>
            </div>

            <button
              onClick={startScanHandler}
              disabled={isScanning || !target}
              className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold uppercase tracking-wider transition-all
                ${isScanning
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  : 'bg-emerald-500 text-black hover:bg-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] active:scale-95'}
              `}
            >
              {isScanning ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  SCANNING...
                </>
              ) : (
                <>
                  <Play size={18} fill="currentColor" />
                  START SCAN
                </>
              )}
            </button>
          </div>
        </div>

        {isScanning && (
          <div className="bg-[#111112] p-5 rounded-2xl border border-[#1a1a1b]">
            <h4 className="text-xs font-mono text-slate-500 uppercase mb-4">Scan Progress</h4>
            <div className="w-full bg-[#0a0a0b] rounded-full h-2 mb-2">
              <div
                className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <div className="text-xs text-slate-400 text-center">{progress}%</div>
          </div>
        )}
      </div>

      <div className="lg:col-span-2 flex flex-col gap-6">
        <Terminal lines={terminalLines} height="h-[500px]" title="SCAN OUTPUT" />
      </div>
    </div>
  );
};

export default Scanning;
