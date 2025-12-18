import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight, Search, Server, Globe, HardDrive, FileText, Key } from 'lucide-react';
import { Service, WebEnumerationResult, SMBResult, FTPResult, SSHResult } from '../types';
import { getServices, getWebEnumeration, getSMBEnumeration, getFTPEnumeration, getSSHEnumeration } from '../services/api';

type TabType = 'web' | 'smb' | 'ftp' | 'ssh';

interface TabData {
  web: WebEnumerationResult[];
  smb: SMBResult[];
  ftp: FTPResult[];
  ssh: SSHResult[];
}

const Enumeration: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [expandedService, setExpandedService] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('web');
  const [tabData, setTabData] = useState<TabData>({
    web: [],
    smb: [],
    ftp: [],
    ssh: [],
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [servicesData, webData, smbData, ftpData, sshData] = await Promise.all([
          getServices(),
          getWebEnumeration(),
          getSMBEnumeration(),
          getFTPEnumeration(),
          getSSHEnumeration(),
        ]);
        setServices(servicesData);
        setTabData({ web: webData, smb: smbData, ftp: ftpData, ssh: sshData });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const toggleExpand = (port: number) => {
    setExpandedService(expandedService === port ? null : port);
  };

  const getFilteredData = (data: any[]) => {
    if (!searchTerm) return data;
    return data.filter(item =>
      Object.values(item).some(value =>
        String(value).toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  };

  const tabs = [
    { key: 'web' as TabType, label: 'Web Enumeration', icon: Globe },
    { key: 'smb' as TabType, label: 'SMB', icon: HardDrive },
    { key: 'ftp' as TabType, label: 'FTP', icon: FileText },
    { key: 'ssh' as TabType, label: 'SSH', icon: Key },
  ];

  if (loading) return <div className="text-white">Loading...</div>;
  if (error) return <div className="text-red-400">{error}</div>;

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
        <input
          type="text"
          placeholder="Filter results..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-[#111112] border border-[#1a1a1b] rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Service List */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-lg font-semibold text-white mb-4">Services</h3>
          {services.map((service) => (
            <div key={service.port} className="bg-[#111112] border border-[#1a1a1b] rounded-lg overflow-hidden">
              <button
                onClick={() => toggleExpand(service.port)}
                className="w-full p-4 text-left flex items-center justify-between hover:bg-[#1a1a1b] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Server size={20} className="text-emerald-400" />
                  <div>
                    <div className="text-white font-medium">{service.name}</div>
                    <div className="text-slate-400 text-sm">Port {service.port} - {service.state}</div>
                  </div>
                </div>
                {expandedService === service.port ? (
                  <ChevronDown size={20} className="text-slate-400" />
                ) : (
                  <ChevronRight size={20} className="text-slate-400" />
                )}
              </button>
              {expandedService === service.port && (
                <div className="p-4 border-t border-[#1a1a1b]">
                  {service.version && (
                    <div className="text-sm text-slate-500">Version: {service.version}</div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-2">
          {expandedService ? (
            <div className="bg-[#111112] border border-[#1a1a1b] rounded-lg overflow-hidden">
              {/* Tabs */}
              <div className="flex border-b border-[#1a1a1b]">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                      activeTab === tab.key
                        ? 'bg-emerald-500 text-black border-b-2 border-emerald-400'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <tab.icon size={16} />
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Table */}
              <div className="p-4">
                <ResultsTable tab={activeTab} data={getFilteredData(tabData[activeTab])} />
              </div>
            </div>
          ) : (
            <div className="bg-[#111112] border border-[#1a1a1b] rounded-lg p-8 text-center">
              <Server size={48} className="text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400">Select a service to view enumeration results</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ResultsTable: React.FC<{ tab: TabType; data: any[] }> = ({ tab, data }) => {
  if (data.length === 0) {
    return <div className="text-slate-500 text-center py-8">No results found</div>;
  }

  const renderTable = () => {
    switch (tab) {
      case 'web':
        return (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1a1a1b]">
                <th className="text-left py-2 text-slate-400">URL</th>
                <th className="text-left py-2 text-slate-400">Status</th>
                <th className="text-left py-2 text-slate-400">Title</th>
                <th className="text-left py-2 text-slate-400">Content Length</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item: WebEnumerationResult, index) => (
                <tr key={index} className="border-b border-[#1a1a1b]">
                  <td className="py-2 text-white">{item.url}</td>
                  <td className="py-2 text-emerald-400">{item.status}</td>
                  <td className="py-2 text-white">{item.title}</td>
                  <td className="py-2 text-slate-400">{item.contentLength}</td>
                </tr>
              ))}
            </tbody>
          </table>
        );
      case 'smb':
        return (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1a1a1b]">
                <th className="text-left py-2 text-slate-400">Share</th>
                <th className="text-left py-2 text-slate-400">Permissions</th>
                <th className="text-left py-2 text-slate-400">Comment</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item: SMBResult, index) => (
                <tr key={index} className="border-b border-[#1a1a1b]">
                  <td className="py-2 text-white">{item.share}</td>
                  <td className="py-2 text-emerald-400">{item.permissions}</td>
                  <td className="py-2 text-slate-400">{item.comment}</td>
                </tr>
              ))}
            </tbody>
          </table>
        );
      case 'ftp':
        return (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1a1a1b]">
                <th className="text-left py-2 text-slate-400">File</th>
                <th className="text-left py-2 text-slate-400">Size</th>
                <th className="text-left py-2 text-slate-400">Permissions</th>
                <th className="text-left py-2 text-slate-400">Modified</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item: FTPResult, index) => (
                <tr key={index} className="border-b border-[#1a1a1b]">
                  <td className="py-2 text-white">{item.file}</td>
                  <td className="py-2 text-slate-400">{item.size}</td>
                  <td className="py-2 text-emerald-400">{item.permissions}</td>
                  <td className="py-2 text-slate-400">{item.modified}</td>
                </tr>
              ))}
            </tbody>
          </table>
        );
      case 'ssh':
        return (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1a1a1b]">
                <th className="text-left py-2 text-slate-400">Key</th>
                <th className="text-left py-2 text-slate-400">Type</th>
                <th className="text-left py-2 text-slate-400">Fingerprint</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item: SSHResult, index) => (
                <tr key={index} className="border-b border-[#1a1a1b]">
                  <td className="py-2 text-white">{item.key}</td>
                  <td className="py-2 text-emerald-400">{item.type}</td>
                  <td className="py-2 text-slate-400">{item.fingerprint}</td>
                </tr>
              ))}
            </tbody>
          </table>
        );
      default:
        return null;
    }
  };

  return <div className="overflow-x-auto">{renderTable()}</div>;
};

export default Enumeration;
