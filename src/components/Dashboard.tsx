import { useState } from 'react';
import { 
  Brain, LayoutDashboard, MessageSquareCode, FileText, 
  GitBranch, Wrench, ShieldCheck, BarChart3, Settings, 
  Sun, Moon, Bell, Menu, X, ArrowLeft
} from 'lucide-react';

import OverviewTab from './OverviewTab';
import CopilotTab from './CopilotTab';
import DocumentsTab from './DocumentsTab';
import GraphTab from './GraphTab';
import MaintenanceTab from './MaintenanceTab';
import ComplianceTab from './ComplianceTab';
import AnalyticsTab from './AnalyticsTab';
import SettingsTab from './SettingsTab';

import { mockMetrics, mockEquipmentList, mockDocuments, mockAlerts, mockComplianceGaps, getPrebakedResponse } from '../mockData';
import type { Message, DocumentFile, ComplianceGap, Alert } from '../types';

interface DashboardProps {
  onBackToLanding: () => void;
}

export default function Dashboard({ onBackToLanding }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  
  // App States
  const [documents, setDocuments] = useState<DocumentFile[]>(mockDocuments);
  const [complianceGaps, setComplianceGaps] = useState<ComplianceGap[]>(mockComplianceGaps);
  const [alerts] = useState<Alert[]>(mockAlerts);
  const [equipmentList] = useState(mockEquipmentList);
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Hello! I am your PlantMind Industrial Knowledge Copilot. 

I can retrieve maintenance guides, safety reports, and operating limit logs for all registered machinery.
Try choosing a suggested query below or type your own question regarding **Pump P-101** or **Boiler B-109**.`,
      timestamp: new Date().toISOString(),
      confidenceScore: 100,
      agentLogs: ['Initialized RAG Copilot Kernel.', 'Linked Neo4j Knowledge Graph.', 'Loaded 1,420 plant documents. Ready.']
    }
  ]);

  // Sidebar Menu Definitions
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'copilot', label: 'AI Copilot', icon: <MessageSquareCode className="w-4 h-4" /> },
    { id: 'documents', label: 'Documents', icon: <FileText className="w-4 h-4" /> },
    { id: 'graph', label: 'Knowledge Graph', icon: <GitBranch className="w-4 h-4" /> },
    { id: 'maintenance', label: 'Maintenance Agent', icon: <Wrench className="w-4 h-4" /> },
    { id: 'compliance', label: 'Compliance', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> }
  ];

  // Document Handler
  const handleUploadDocument = (file: { name: string; size: string; category: string; type: string }) => {
    const newDoc: DocumentFile = {
      id: `DOC-00${documents.length + 1}`,
      name: file.name,
      size: file.size,
      type: file.type,
      uploadDate: new Date().toISOString().split('T')[0],
      status: 'indexed',
      progress: 100,
      version: 'v1.0',
      author: 'Marcus Aurelius',
      category: file.category as DocumentFile['category']
    };
    setDocuments(prev => [newDoc, ...prev]);
  };

  const handleDeleteDocument = (id: string) => {
    setDocuments(prev => prev.filter(doc => doc.id !== id));
  };

  // Copilot Message Handler
  const handleSendMessage = (text: string) => {
    const userMsg: Message = {
      id: `msg-${Date.now()}-user`,
      role: 'user',
      content: text,
      timestamp: new Date().toISOString()
    };

    const thinkingMsg: Message = {
      id: `msg-${Date.now()}-think`,
      role: 'assistant',
      content: '',
      status: 'thinking',
      timestamp: new Date().toISOString(),
      agentLogs: [
        'Retrieving embeddings from Qdrant vector store...',
        'Checking relations mapping in Neo4j graph db...',
        'Cross-referencing safety files...'
      ]
    };

    setMessages(prev => [...prev, userMsg, thinkingMsg]);

    // Simulate Agent Delay response
    setTimeout(() => {
      const response = getPrebakedResponse(text);
      const finalMsg: Message = {
        id: `msg-${Date.now()}-assistant`,
        role: 'assistant',
        content: response.content,
        confidenceScore: response.confidenceScore,
        citations: response.citations,
        agentLogs: response.agentLogs,
        status: 'done',
        timestamp: new Date().toISOString()
      };

      setMessages(prev => prev.map(m => m.status === 'thinking' ? finalMsg : m));
    }, 1500);
  };

  // Resolve compliance gaps handler
  const handleResolveGap = (id: string) => {
    setComplianceGaps(prev => prev.map(gap => 
      gap.id === id ? { ...gap, status: 'resolved' as const } : gap
    ));
  };

  // Select alert from Overview
  const handleSelectAlert = (alertId: string) => {
    setSelectedAlertId(alertId);
    // Find equipment associated with the alert to set as active in the Maintenance tab
    const alert = alerts.find(a => a.id === alertId);
    if (alert) {
      // Logic handled inside tab selector
    }
  };

  const handleClearSelectedAlert = () => {
    setSelectedAlertId(null);
  };

  // Active Alerts count for Indicator
  const activeAlertsCount = alerts.filter(a => a.status === 'active').length;

  return (
    <div className={`flex h-screen overflow-hidden font-sans ${
      theme === 'light' ? 'bg-slate-50 text-slate-900' : 'bg-slate-950 text-slate-100'
    }`}>
      
      {/* Responsive Navigation Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 border-r transition-transform duration-300 md:relative md:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-0 -ml-64'
      } ${
        theme === 'light' 
          ? 'bg-white border-slate-200' 
          : 'bg-slate-950 border-slate-800'
      }`}>
        <div className="flex flex-col h-full justify-between">
          
          {/* Top Logo */}
          <div>
            <div className="p-6 flex items-center justify-between border-b border-slate-800/20">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center shadow shadow-brand-500/20">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className={`font-display font-bold text-lg tracking-tight ${
                    theme === 'light' ? 'text-slate-900' : 'text-slate-100'
                  }`}>
                    PlantMind
                  </span>
                  <span className="text-[10px] text-brand-400 font-bold ml-1 bg-brand-500/10 px-1 py-0.2 rounded border border-brand-500/20">AI</span>
                </div>
              </div>

              {/* Close menu for Mobile */}
              <button 
                onClick={() => setSidebarOpen(false)}
                className="md:hidden p-1.5 rounded-lg hover:bg-slate-800/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Menu options list */}
            <nav className="p-4 space-y-1.5">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    // Close sidebar on mobile
                    if (window.innerWidth < 768) setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3.5 px-4.5 py-3 text-xs font-semibold rounded-xl transition-all ${
                    activeTab === item.id 
                      ? 'bg-brand-600 text-white shadow shadow-brand-500/10' 
                      : theme === 'light'
                      ? 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      : 'text-slate-400 hover:bg-slate-900/60 hover:text-slate-200'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  
                  {/* Quick counter bubble for alert/compliance counts */}
                  {item.id === 'maintenance' && activeAlertsCount > 0 && (
                    <span className="ml-auto w-4.5 h-4.5 bg-rose-500 text-white rounded-full flex items-center justify-center text-[9px] font-bold">
                      {activeAlertsCount}
                    </span>
                  )}
                  {item.id === 'compliance' && complianceGaps.filter(g => g.status === 'open').length > 0 && (
                    <span className="ml-auto w-4.5 h-4.5 bg-amber-500 text-slate-950 rounded-full flex items-center justify-center text-[9px] font-bold">
                      {complianceGaps.filter(g => g.status === 'open').length}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* Bottom user settings action cards */}
          <div className={`p-4 border-t ${
            theme === 'light' ? 'border-slate-200 bg-slate-50' : 'border-slate-850 bg-slate-900/10'
          }`}>
            <button 
              onClick={onBackToLanding}
              className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-semibold transition-all ${
                theme === 'light'
                  ? 'border-slate-200 hover:bg-slate-100 text-slate-600'
                  : 'border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-slate-200'
              }`}
            >
              <ArrowLeft className="w-4 h-4" /> Exit Console
            </button>
          </div>

        </div>
      </aside>

      {/* Main Content Area Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        
        {/* Top App Header */}
        <header className={`px-6 py-4 flex items-center justify-between border-b ${
          theme === 'light' ? 'bg-white border-slate-200' : 'bg-slate-950/70 border-slate-800'
        }`}>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-1.5 rounded-lg hover:bg-slate-800/10"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-display font-extrabold text-lg capitalize tracking-tight">
              {menuItems.find(m => m.id === activeTab)?.label}
            </h1>
          </div>

          {/* Toolbar icons */}
          <div className="flex items-center space-x-4">
            {/* Theme switcher */}
            <button 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={`p-2 rounded-xl border transition-all ${
                theme === 'light' 
                  ? 'border-slate-200 hover:bg-slate-100 text-slate-600' 
                  : 'border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-slate-200'
              }`}
              title="Toggle Theme"
            >
              {theme === 'light' ? <Moon className="w-4.5 h-4.5" /> : <Sun className="w-4.5 h-4.5" />}
            </button>

            {/* Alerts Bell notification counts */}
            <div className="relative">
              <button 
                onClick={() => {
                  setActiveTab('maintenance');
                  setSelectedAlertId(null);
                }}
                className={`p-2 rounded-xl border transition-all ${
                  theme === 'light' 
                    ? 'border-slate-200 hover:bg-slate-100 text-slate-600' 
                    : 'border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Bell className="w-4.5 h-4.5" />
                {activeAlertsCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                )}
              </button>
            </div>

            {/* Profile Icon */}
            <div className="flex items-center space-x-3 border-l pl-4 border-slate-800/20">
              <div className="w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center font-bold text-xs text-white">
                MA
              </div>
              <div className="hidden lg:block text-left">
                <div className="text-xs font-bold text-slate-300">Marcus A.</div>
                <div className="text-[9px] text-slate-500 font-mono">Lead Engineer</div>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Tab Body */}
        <main className="flex-1 overflow-y-auto p-6 relative">
          
          {activeTab === 'overview' && (
            <OverviewTab 
              metrics={mockMetrics}
              alerts={alerts}
              equipmentList={equipmentList}
              onSelectTab={setActiveTab}
              onSelectAlert={handleSelectAlert}
            />
          )}

          {activeTab === 'copilot' && (
            <CopilotTab 
              messages={messages}
              onSendMessage={handleSendMessage}
            />
          )}

          {activeTab === 'documents' && (
            <DocumentsTab 
              documents={documents}
              onUploadDocument={handleUploadDocument}
              onDeleteDocument={handleDeleteDocument}
            />
          )}

          {activeTab === 'graph' && (
            <GraphTab />
          )}

          {activeTab === 'maintenance' && (
            <MaintenanceTab 
              equipmentList={equipmentList}
              alerts={alerts}
              selectedAlertId={selectedAlertId}
              onClearSelectedAlert={handleClearSelectedAlert}
            />
          )}

          {activeTab === 'compliance' && (
            <ComplianceTab 
              complianceGaps={complianceGaps}
              onResolveGap={handleResolveGap}
            />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsTab />
          )}

          {activeTab === 'settings' && (
            <SettingsTab />
          )}

        </main>

      </div>

    </div>
  );
}
