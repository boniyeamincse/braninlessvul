import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity,
  Shield,
  AlertTriangle,
  CheckCircle,
  Play,
  FileText,
  TrendingUp,
  Clock
} from 'lucide-react';
import { ScanResult, Vulnerability } from '../types';
import { getCompletedScans, getVulnerabilities } from '../services/api';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [scans, setScans] = useState<ScanResult[]>([]);
  const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [scansData, vulnsData] = await Promise.all([
          getCompletedScans(),
          getVulnerabilities()
        ]);
        setScans(scansData);
        setVulnerabilities(vulnsData);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Calculate statistics
  const totalScans = scans.length;
  const totalVulnerabilities = vulnerabilities.length;
  const criticalVulns = vulnerabilities.filter(v => v.severity === 'Critical').length;
  const highVulns = vulnerabilities.filter(v => v.severity === 'High').length;
  const mediumVulns = vulnerabilities.filter(v => v.severity === 'Medium').length;
  const lowVulns = vulnerabilities.filter(v => v.severity === 'Low').length;

  // Recent scans (last 5)
  const recentScans = scans.slice(-5).reverse();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-emerald-400">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Security Dashboard</h1>
        <div className="text-sm text-slate-400">
          Last updated: {new Date().toLocaleString()}
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#111112] p-6 rounded-2xl border border-[#1a1a1b]">
          <div className="flex items-center gap-3 mb-4">
            <Activity className="text-emerald-400" size={24} />
            <h3 className="text-lg font-semibold text-white">Total Scans</h3>
          </div>
          <div className="text-3xl font-bold text-emerald-400">{totalScans}</div>
          <div className="text-sm text-slate-400 mt-2">Completed security assessments</div>
        </div>

        <div className="bg-[#111112] p-6 rounded-2xl border border-[#1a1a1b]">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="text-blue-400" size={24} />
            <h3 className="text-lg font-semibold text-white">Vulnerabilities</h3>
          </div>
          <div className="text-3xl font-bold text-blue-400">{totalVulnerabilities}</div>
          <div className="text-sm text-slate-400 mt-2">Total identified issues</div>
        </div>

        <div className="bg-[#111112] p-6 rounded-2xl border border-[#1a1a1b]">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="text-red-400" size={24} />
            <h3 className="text-lg font-semibold text-white">Critical Issues</h3>
          </div>
          <div className="text-3xl font-bold text-red-400">{criticalVulns}</div>
          <div className="text-sm text-slate-400 mt-2">High-priority threats</div>
        </div>

        <div className="bg-[#111112] p-6 rounded-2xl border border-[#1a1a1b]">
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle className="text-green-400" size={24} />
            <h3 className="text-lg font-semibold text-white">Scan Success Rate</h3>
          </div>
          <div className="text-3xl font-bold text-green-400">
            {totalScans > 0 ? Math.round((scans.filter(s => s.status === 'completed').length / totalScans) * 100) : 0}%
          </div>
          <div className="text-sm text-slate-400 mt-2">Successful scans</div>
        </div>
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vulnerability Severity Chart */}
        <div className="bg-[#111112] p-6 rounded-2xl border border-[#1a1a1b]">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <TrendingUp size={18} className="text-emerald-400" />
            Vulnerability Distribution
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">Critical</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-[#0a0a0b] rounded-full h-2">
                  <div
                    className="bg-red-500 h-2 rounded-full"
                    style={{ width: `${totalVulnerabilities > 0 ? (criticalVulns / totalVulnerabilities) * 100 : 0}%` }}
                  ></div>
                </div>
                <span className="text-sm text-white w-8 text-right">{criticalVulns}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">High</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-[#0a0a0b] rounded-full h-2">
                  <div
                    className="bg-orange-500 h-2 rounded-full"
                    style={{ width: `${totalVulnerabilities > 0 ? (highVulns / totalVulnerabilities) * 100 : 0}%` }}
                  ></div>
                </div>
                <span className="text-sm text-white w-8 text-right">{highVulns}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">Medium</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-[#0a0a0b] rounded-full h-2">
                  <div
                    className="bg-yellow-500 h-2 rounded-full"
                    style={{ width: `${totalVulnerabilities > 0 ? (mediumVulns / totalVulnerabilities) * 100 : 0}%` }}
                  ></div>
                </div>
                <span className="text-sm text-white w-8 text-right">{mediumVulns}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">Low</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-[#0a0a0b] rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: `${totalVulnerabilities > 0 ? (lowVulns / totalVulnerabilities) * 100 : 0}%` }}
                  ></div>
                </div>
                <span className="text-sm text-white w-8 text-right">{lowVulns}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Scans */}
        <div className="bg-[#111112] p-6 rounded-2xl border border-[#1a1a1b]">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <Clock size={18} className="text-emerald-400" />
            Recent Scans
          </h3>
          <div className="space-y-4">
            {recentScans.length > 0 ? (
              recentScans.map((scan) => (
                <div key={scan.id} className="flex items-center justify-between p-3 bg-[#0a0a0b] rounded-lg">
                  <div>
                    <div className="text-sm text-white font-medium">{scan.type} Scan</div>
                    <div className="text-xs text-slate-400">
                      {new Date(scan.startTime).toLocaleDateString()} • {scan.vulnerabilitiesFound} vulnerabilities
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded text-xs font-medium ${
                    scan.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                    scan.status === 'failed' ? 'bg-red-500/20 text-red-400' :
                    'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {scan.status}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-slate-400 py-8">No scans completed yet</div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-[#111112] p-6 rounded-2xl border border-[#1a1a1b]">
        <h3 className="text-lg font-semibold text-white mb-6">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={() => navigate('/scanning')}
            className="flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg hover:bg-emerald-500/20 transition-colors group"
          >
            <Play size={20} className="text-emerald-400 group-hover:text-emerald-300" />
            <div className="text-left">
              <div className="text-white font-medium">Start New Scan</div>
              <div className="text-sm text-slate-400">Initiate a security assessment</div>
            </div>
          </button>

          <button
            onClick={() => navigate('/reporting')}
            className="flex items-center gap-3 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg hover:bg-blue-500/20 transition-colors group"
          >
            <FileText size={20} className="text-blue-400 group-hover:text-blue-300" />
            <div className="text-left">
              <div className="text-white font-medium">View Reports</div>
              <div className="text-sm text-slate-400">Access detailed scan reports</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
