export interface Citation {
  id: string;
  title: string;
  page: number;
  section: string;
  text: string;
  matchScore: number;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  confidenceScore?: number;
  citations?: Citation[];
  status?: 'thinking' | 'done' | 'error';
  agentLogs?: string[];
  timestamp: string;
}

export interface DocumentFile {
  id: string;
  name: string;
  size: string;
  type: string;
  uploadDate: string;
  status: 'uploading' | 'processing' | 'indexed' | 'failed';
  progress: number;
  version: string;
  author: string;
  category: 'SOP' | 'Manual' | 'Maintenance' | 'Compliance' | 'Report';
}

export interface GraphNode {
  id: string;
  label: string;
  type: 'equipment' | 'maintenance' | 'failure' | 'engineer' | 'report';
  details?: Record<string, string>;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  label: string;
}

export interface Alert {
  id: string;
  severity: 'critical' | 'warning' | 'info';
  equipmentId: string;
  equipmentName: string;
  type: string;
  message: string;
  timestamp: string;
  status: 'active' | 'resolved';
  rootCauseAnalysis?: {
    summary: string;
    probableCause: string;
    recommendation: string;
    confidence: number;
  };
}

export interface Equipment {
  id: string;
  name: string;
  healthScore: number;
  status: 'nominal' | 'warning' | 'critical';
  category: 'Pump' | 'Turbine' | 'Compressor' | 'Boiler' | 'Valve';
  lastMaintenance: string;
  metrics: {
    temperature: number;
    pressure: number;
    vibration: number;
    operatingHours: number;
  };
}

export interface ComplianceGap {
  id: string;
  standard: string;
  section: string;
  severity: 'high' | 'medium' | 'low';
  description: string;
  status: 'open' | 'resolved';
  documentName: string;
  dateFlagged: string;
  recommendedAction: string;
}

export interface SystemMetrics {
  totalDocuments: number;
  activeAssets: number;
  complianceScore: number;
  criticalAlerts: number;
  knowledgeQueries: number;
  maintenanceSavings: string;
}
