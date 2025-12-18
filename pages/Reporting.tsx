import React, { useState, useEffect } from 'react';
import {
  FileText,
  Download,
  Eye,
  X,
  CheckCircle,
  AlertCircle,
  Loader,
  FileJson,
  Code,
  Layout
} from 'lucide-react';
import { ScanResult, Report, ReportType, ExportFormat } from '../types';
import { getCompletedScans, generateReport, exportReport } from '../services/api';

const Reporting: React.FC = () => {
  const [scans, setScans] = useState<ScanResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedScan, setSelectedScan] = useState<ScanResult | null>(null);
  const [reportType, setReportType] = useState<ReportType>('Executive');
  const [generating, setGenerating] = useState(false);
  const [currentReport, setCurrentReport] = useState<Report | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [exporting, setExporting] = useState<ExportFormat | null>(null);

  useEffect(() => {
    fetchCompletedScans();
  }, []);

  const fetchCompletedScans = async () => {
    try {
      const data = await getCompletedScans();
      setScans(data);
    } catch (error) {
      console.error('Failed to fetch completed scans:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateReport = async () => {
    if (!selectedScan) return;
    setGenerating(true);
    try {
      const report = await generateReport(selectedScan.id, reportType);
      setCurrentReport(report);
      setPreviewOpen(true);
    } catch (error) {
      console.error('Failed to generate report:', error);
    } finally {
      setGenerating(false);
    }
  };

  const handleExport = async (format: ExportFormat) => {
    if (!currentReport) return;
    setExporting(format);
    try {
      const blob = await exportReport(currentReport.id, format);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `report_${currentReport.id}.${format.toLowerCase()}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Failed to export report:', error);
    } finally {
      setExporting(null);
    }
  };

  const closePreview = () => {
    setPreviewOpen(false);
    setCurrentReport(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader className="animate-spin text-emerald-500" size={32} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-[#111112] p-6 rounded-2xl border border-[#1a1a1b]">
        <h1 className="text-2xl font-bold text-white mb-6">Reporting</h1>

        {/* Completed Scans List */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Completed Scans</h2>
          {scans.length === 0 ? (
            <p className="text-slate-400">No completed scans available.</p>
          ) : (
            <div className="space-y-2">
              {scans.map((scan) => (
                <div
                  key={scan.id}
                  className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                    selectedScan?.id === scan.id
                      ? 'border-emerald-500 bg-emerald-500/10'
                      : 'border-[#1a1a1b] bg-[#0a0a0b] hover:border-slate-700'
                  }`}
                  onClick={() => setSelectedScan(scan)}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-white font-medium">Scan {scan.id}</p>
                      <p className="text-slate-400 text-sm">
                        Target: {scan.targetId} | Type: {scan.type} | Vulnerabilities: {scan.vulnerabilitiesFound}
                      </p>
                      <p className="text-slate-500 text-xs">
                        Completed: {new Date(scan.endTime || '').toLocaleString()}
                      </p>
                    </div>
                    <CheckCircle className="text-emerald-500" size={20} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Generate Report Section */}
        {selectedScan && (
          <div className="mt-6 p-4 bg-[#0a0a0b] rounded-lg border border-[#1a1a1b]">
            <h3 className="text-white font-medium mb-4">Generate Report for Selected Scan</h3>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <div className="flex gap-2">
                <label className="flex items-center gap-2 text-slate-400">
                  <input
                    type="radio"
                    name="reportType"
                    value="Executive"
                    checked={reportType === 'Executive'}
                    onChange={(e) => setReportType(e.target.value as ReportType)}
                    className="text-emerald-500"
                  />
                  Executive
                </label>
                <label className="flex items-center gap-2 text-slate-400">
                  <input
                    type="radio"
                    name="reportType"
                    value="Technical"
                    checked={reportType === 'Technical'}
                    onChange={(e) => setReportType(e.target.value as ReportType)}
                    className="text-emerald-500"
                  />
                  Technical
                </label>
              </div>
              <button
                onClick={handleGenerateReport}
                disabled={generating}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-black font-bold rounded-lg hover:bg-emerald-400 transition-colors disabled:opacity-50"
              >
                {generating ? <Loader className="animate-spin" size={16} /> : <FileText size={16} />}
                Generate Report
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Export Options */}
      {currentReport && (
        <div className="bg-[#111112] p-6 rounded-2xl border border-[#1a1a1b]">
          <h2 className="text-lg font-semibold text-white mb-4">Export Report</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              onClick={() => handleExport('PDF')}
              disabled={exporting === 'PDF'}
              className="flex items-center justify-center gap-2 p-4 bg-[#0a0a0b] border border-[#1a1a1b] rounded-lg hover:border-emerald-500 transition-colors disabled:opacity-50"
            >
              {exporting === 'PDF' ? <Loader className="animate-spin" size={20} /> : <FileText size={20} className="text-emerald-500" />}
              <div className="text-left">
                <p className="text-white font-medium">PDF</p>
                <p className="text-slate-400 text-sm">Portable Document</p>
              </div>
            </button>
            <button
              onClick={() => handleExport('HTML')}
              disabled={exporting === 'HTML'}
              className="flex items-center justify-center gap-2 p-4 bg-[#0a0a0b] border border-[#1a1a1b] rounded-lg hover:border-emerald-500 transition-colors disabled:opacity-50"
            >
              {exporting === 'HTML' ? <Loader className="animate-spin" size={20} /> : <Layout size={20} className="text-emerald-500" />}
              <div className="text-left">
                <p className="text-white font-medium">HTML</p>
                <p className="text-slate-400 text-sm">Interactive Web</p>
              </div>
            </button>
            <button
              onClick={() => handleExport('JSON')}
              disabled={exporting === 'JSON'}
              className="flex items-center justify-center gap-2 p-4 bg-[#0a0a0b] border border-[#1a1a1b] rounded-lg hover:border-emerald-500 transition-colors disabled:opacity-50"
            >
              {exporting === 'JSON' ? <Loader className="animate-spin" size={20} /> : <FileJson size={20} className="text-emerald-500" />}
              <div className="text-left">
                <p className="text-white font-medium">JSON</p>
                <p className="text-slate-400 text-sm">Raw Data</p>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Report Preview Modal */}
      {previewOpen && currentReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-[#111112] rounded-2xl border border-[#1a1a1b] max-w-4xl w-full mx-4 max-h-[80vh] overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-[#1a1a1b]">
              <h2 className="text-xl font-bold text-white">Report Preview</h2>
              <button onClick={closePreview} className="text-slate-400 hover:text-white">
                <X size={24} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              <div className="prose prose-invert max-w-none">
                <h3>{currentReport.type} Report</h3>
                <p><strong>Scan ID:</strong> {currentReport.scanId}</p>
                <p><strong>Generated:</strong> {new Date(currentReport.generatedAt).toLocaleString()}</p>
                <div className="mt-4 whitespace-pre-wrap text-slate-300">
                  {currentReport.content}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reporting;
