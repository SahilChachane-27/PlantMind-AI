import type { Equipment, DocumentFile, GraphNode, GraphEdge, Alert, ComplianceGap, SystemMetrics } from './types';

export const mockMetrics: SystemMetrics = {
  totalDocuments: 1420,
  activeAssets: 48,
  complianceScore: 94.2,
  criticalAlerts: 3,
  knowledgeQueries: 8642,
  maintenanceSavings: '$240,000'
};

export const mockEquipmentList: Equipment[] = [
  {
    id: 'P-101',
    name: 'Main Feed Pump P-101',
    healthScore: 68,
    status: 'warning',
    category: 'Pump',
    lastMaintenance: '2026-05-12',
    metrics: {
      temperature: 78.4,
      pressure: 42.1,
      vibration: 6.8,
      operatingHours: 4210
    }
  },
  {
    id: 'T-302',
    name: 'Steam Turbine T-302',
    healthScore: 92,
    status: 'nominal',
    category: 'Turbine',
    lastMaintenance: '2026-04-01',
    metrics: {
      temperature: 245.2,
      pressure: 180.5,
      vibration: 2.1,
      operatingHours: 12450
    }
  },
  {
    id: 'C-04',
    name: 'Reciprocating Compressor C-04',
    healthScore: 42,
    status: 'critical',
    category: 'Compressor',
    lastMaintenance: '2026-06-10',
    metrics: {
      temperature: 112.9,
      pressure: 280.4,
      vibration: 12.4,
      operatingHours: 8940
    }
  },
  {
    id: 'B-109',
    name: 'High-Pressure Boiler B-109',
    healthScore: 89,
    status: 'nominal',
    category: 'Boiler',
    lastMaintenance: '2026-02-18',
    metrics: {
      temperature: 320.1,
      pressure: 410.2,
      vibration: 1.2,
      operatingHours: 24100
    }
  },
  {
    id: 'V-501',
    name: 'Gas Feed Flow Control Valve V-501',
    healthScore: 98,
    status: 'nominal',
    category: 'Valve',
    lastMaintenance: '2026-05-20',
    metrics: {
      temperature: 38.6,
      pressure: 12.4,
      vibration: 0.8,
      operatingHours: 1850
    }
  }
];

export const mockDocuments: DocumentFile[] = [
  {
    id: 'DOC-001',
    name: 'OEM_Pump_P-101_Manual.pdf',
    size: '18.4 MB',
    type: 'PDF',
    uploadDate: '2026-01-10',
    status: 'indexed',
    progress: 100,
    version: 'v2.4',
    author: 'Flowserve Corp',
    category: 'Manual'
  },
  {
    id: 'DOC-002',
    name: 'SOP-402_Emergency_Shutdown_Procedures.pdf',
    size: '2.1 MB',
    type: 'PDF',
    uploadDate: '2026-02-15',
    status: 'indexed',
    progress: 100,
    version: 'v4.1',
    author: 'Plant Safety Committee',
    category: 'SOP'
  },
  {
    id: 'DOC-003',
    name: 'Boiler_B-109_Annual_Inspection_Report_2025.docx',
    size: '4.8 MB',
    type: 'DOCX',
    uploadDate: '2026-03-01',
    status: 'indexed',
    progress: 100,
    version: 'v1.0',
    author: 'Hartford Steam Boiler Inc',
    category: 'Compliance'
  },
  {
    id: 'DOC-004',
    name: 'C-04_Vibration_Spectra_Failure_Analysis.xlsx',
    size: '14.2 MB',
    type: 'Excel',
    uploadDate: '2026-06-12',
    status: 'indexed',
    progress: 100,
    version: 'v1.1',
    author: 'Apex Diagnostics Ltd',
    category: 'Report'
  },
  {
    id: 'DOC-005',
    name: 'OSHA_Title29_Boiler_Pressure_Regulations.pdf',
    size: '12.5 MB',
    type: 'PDF',
    uploadDate: '2026-01-05',
    status: 'indexed',
    progress: 100,
    version: 'v2025.2',
    author: 'US Dept of Labor',
    category: 'Compliance'
  },
  {
    id: 'DOC-006',
    name: 'Pump_P-101_Lubrication_Log_Q1_2026.xlsx',
    size: '8.7 MB',
    type: 'Excel',
    uploadDate: '2026-04-10',
    status: 'indexed',
    progress: 100,
    version: 'v3.2',
    author: 'Marcus Aurelius (Lead Technician)',
    category: 'Maintenance'
  }
];

export const mockAlerts: Alert[] = [
  {
    id: 'ALT-101',
    severity: 'warning',
    equipmentId: 'P-101',
    equipmentName: 'Main Feed Pump P-101',
    type: 'Bearing Temperature High',
    message: 'Outboard bearing temperature reached 78.4°C, exceeding warning threshold of 75°C.',
    timestamp: '2026-06-22T20:15:00Z',
    status: 'active',
    rootCauseAnalysis: {
      summary: 'Incipient lubricant degradation or shaft misalignment.',
      probableCause: 'Oil level in reservoir is near the lower threshold, coupled with a 5% increase in axial force indicating minor impeller imbalance.',
      recommendation: 'Check oil level in Pump P-101 oil housing. Schedule oil flush and inspection of bearing casing within 48 operating hours.',
      confidence: 88
    }
  },
  {
    id: 'ALT-102',
    severity: 'critical',
    equipmentId: 'C-04',
    equipmentName: 'Reciprocating Compressor C-04',
    type: 'Vibration Amplitude Spike',
    message: 'Discharge cylinder stage 2 vibration amplitude spiked to 12.4 mm/s RMS. Critical trip threshold is 10.0 mm/s.',
    timestamp: '2026-06-22T21:05:00Z',
    status: 'active',
    rootCauseAnalysis: {
      summary: 'Imminent loose valve assembly or piston rod fatigue.',
      probableCause: 'Cyclical vibration patterns match stage 2 suction valve keeper failure signatures from Apex diagnostics database.',
      recommendation: 'Initiate emergency controlled shutdown of Compressor C-04. Inspect stage 2 valve assembly immediately to prevent major mechanical breakage.',
      confidence: 94
    }
  },
  {
    id: 'ALT-103',
    severity: 'info',
    equipmentId: 'B-109',
    equipmentName: 'High-Pressure Boiler B-109',
    type: 'Sootblower Cycle Reminder',
    message: 'Boiler B-109 stack temperature is trending upwards (+12°C over 48 hours). Scheduled sootblower cycle recommended.',
    timestamp: '2026-06-22T14:30:00Z',
    status: 'active',
    rootCauseAnalysis: {
      summary: 'Normal tube fouling.',
      probableCause: 'Expected accumulation of combustion residue on steam generating tubes.',
      recommendation: 'Execute standard sootblower sequence during next low-load shift.',
      confidence: 99
    }
  }
];

export const mockComplianceGaps: ComplianceGap[] = [
  {
    id: 'GAP-001',
    standard: 'OSHA 1910.119',
    section: 'Section (d) - Process Safety Information',
    severity: 'high',
    description: 'Piping and Instrumentation Diagrams (P&IDs) for Main Feed Pump P-101 are not current. Field modifications from May 12, 2026 are not reflected in the master CAD drawing database.',
    status: 'open',
    documentName: 'OEM_Pump_P-101_Manual.pdf',
    dateFlagged: '2026-06-15',
    recommendedAction: 'Trigger design group review. Compare field redlines against drawing PM-PID-101. Upload updated P&ID sheet 1 within 14 days.'
  },
  {
    id: 'GAP-002',
    standard: 'ASME Boiler Code Section VII',
    section: 'Clause 7.4 - Safety Relief Valve Testing',
    severity: 'medium',
    description: 'Relief valve RV-109 on Boiler B-109 has exceeded its annual calibration window by 18 days. Calibration log is missing from quarterly compliance files.',
    status: 'open',
    documentName: 'Boiler_B-109_Annual_Inspection_Report_2025.docx',
    dateFlagged: '2026-06-18',
    recommendedAction: 'Coordinate with valve testing crew. Perform a field lift-pressure test or swap with certified spare relief valve RV-109-S. Document test curves in compliance tracker.'
  },
  {
    id: 'GAP-003',
    standard: 'EPA CAA Title V',
    section: 'Part 70 - Stack Emissions Monitoring',
    severity: 'low',
    description: 'Sulfur dioxide emission quarterly average is within limits, but the reporting format uploaded for Q1 lacks the required third-party lab calibration certificate for the continuous emissions monitor (CEMS).',
    status: 'resolved',
    documentName: 'OSHA_Title29_Boiler_Pressure_Regulations.pdf',
    dateFlagged: '2026-05-10',
    recommendedAction: 'Retrieve lab calibration certificate dated Feb 4, 2026, merge it into report EPA-CEMS-Q1-2026, and re-upload file.'
  }
];

export const mockGraphData: { nodes: GraphNode[]; edges: GraphEdge[] } = {
  nodes: [
    { id: 'EQ-P101', label: 'Main Feed Pump P-101', type: 'equipment', details: { Category: 'Pump', Model: 'Flowserve Mark 3', Health: '68%', Location: 'Refinery Loop A' } },
    { id: 'EQ-T302', label: 'Steam Turbine T-302', type: 'equipment', details: { Category: 'Turbine', Model: 'GE Power 150MW', Health: '92%', Location: 'Generator Hall B' } },
    { id: 'EQ-C04', label: 'Compressor C-04', type: 'equipment', details: { Category: 'Compressor', Model: 'Dresser-Rand Recip', Health: '42%', Location: 'Gas Compression Block' } },
    
    { id: 'MA-J408', label: 'Lube Oil Flush J-408', type: 'maintenance', details: { Date: '2026-05-12', Technician: 'John Doe', Status: 'Completed', Cost: '$1,200' } },
    { id: 'MA-J512', label: 'Bearing Swap J-512', type: 'maintenance', details: { Date: '2026-06-14', Technician: 'Sarah Connor', Status: 'Scheduled', Cost: '$4,500' } },
    
    { id: 'FL-CAV', label: 'Impeller Cavitation F-02', type: 'failure', details: { Detected: '2026-05-08', Severity: 'Moderate', Mechanism: 'Low suction head' } },
    { id: 'FL-VALVE', label: 'Valve Seat Crack F-12', type: 'failure', details: { Detected: '2026-06-12', Severity: 'High', Mechanism: 'Thermal stress fatigue' } },
    
    { id: 'ENG-SARAH', label: 'Sarah Connor', type: 'engineer', details: { Role: 'Senior Reliability Engineer', Certifications: 'CRE, ASME III', Department: 'Mechanical Integrity' } },
    { id: 'ENG-JOHN', label: 'John Doe', type: 'engineer', details: { Role: 'Maintenance Technician', Certifications: 'API 510, API 570', Department: 'Rotating Equipment' } },
    
    { id: 'REP-VIBE', label: 'Vibration Survey Rpt-22', type: 'report', details: { Date: '2026-06-10', Format: 'PDF', Author: 'Apex Diagnostics', Findings: 'Excessive stage 2 discharge peak' } },
    { id: 'REP-ROOT', label: 'P-101 Failure RCA', type: 'report', details: { Date: '2026-05-15', Format: 'PDF', Author: 'Sarah Connor', Conclusions: 'Cavitation due to suction valve throttling' } }
  ],
  edges: [
    { id: 'E1', source: 'EQ-P101', target: 'MA-J408', label: 'MAINTAINED_BY' },
    { id: 'E2', source: 'EQ-P101', target: 'FL-CAV', label: 'SUFFERED_FAILURE' },
    { id: 'E3', source: 'MA-J408', target: 'ENG-JOHN', label: 'EXECUTED_BY' },
    { id: 'E4', source: 'FL-CAV', target: 'ENG-SARAH', label: 'INVESTIGATED_BY' },
    { id: 'E5', source: 'ENG-SARAH', target: 'REP-ROOT', label: 'AUTHORED' },
    { id: 'E6', source: 'EQ-P101', target: 'REP-ROOT', label: 'REFERENCED_IN' },
    
    { id: 'E7', source: 'EQ-C04', target: 'FL-VALVE', label: 'SUFFERED_FAILURE' },
    { id: 'E8', source: 'FL-VALVE', target: 'REP-VIBE', label: 'DOCUMENTED_IN' },
    { id: 'E9', source: 'EQ-C04', target: 'MA-J512', label: 'PLANNED_JOB' },
    { id: 'E10', source: 'MA-J512', target: 'ENG-SARAH', label: 'SUPERVISED_BY' }
  ]
};

export const mockAnalytics = {
  assetHealthTrend: [
    { month: 'Jan', Pump: 85, Turbine: 95, Compressor: 78, Average: 86 },
    { month: 'Feb', Pump: 82, Turbine: 94, Compressor: 74, Average: 83.3 },
    { month: 'Mar', Pump: 78, Turbine: 93, Compressor: 68, Average: 79.6 },
    { month: 'Apr', Pump: 74, Turbine: 93, Compressor: 58, Average: 75 },
    { month: 'May', Pump: 69, Turbine: 92, Compressor: 49, Average: 70 },
    { month: 'Jun', Pump: 68, Turbine: 92, Compressor: 42, Average: 67.3 }
  ],
  incidentDistribution: [
    { name: 'Lubrication', value: 35 },
    { name: 'Vibration/Alignment', value: 30 },
    { name: 'Thermal Overload', value: 15 },
    { name: 'Electrical Fault', value: 12 },
    { name: 'Seal/Gasket Leaks', value: 8 }
  ],
  complianceProgress: [
    { week: 'Wk 21', audits: 82, unresolved: 12 },
    { week: 'Wk 22', audits: 85, unresolved: 9 },
    { week: 'Wk 23', audits: 88, unresolved: 7 },
    { week: 'Wk 24', audits: 91, unresolved: 5 },
    { week: 'Wk 25', audits: 94, unresolved: 2 }
  ],
  queryAnalytics: [
    { day: 'Mon', count: 185, failed: 2 },
    { day: 'Tue', count: 240, failed: 4 },
    { day: 'Wed', count: 295, failed: 3 },
    { day: 'Thu', count: 210, failed: 1 },
    { day: 'Fri', count: 320, failed: 5 },
    { day: 'Sat', count: 120, failed: 0 },
    { day: 'Sun', count: 95, failed: 0 }
  ]
};

// Pre-baked responses for target queries
export const getPrebakedResponse = (query: string) => {
  const normalized = query.toLowerCase().trim();
  
  if (normalized.includes('pump p-101') && normalized.includes('maintenance')) {
    return {
      content: `### Maintenance Schedule for Main Feed Pump P-101

Based on the [OEM_Pump_P-101_Manual.pdf](doc-001) (Section 4.2) and recent field logs, the scheduled maintenance matrix is as follows:

1. **Lube Oil Replacement (Weekly / 150 hours)**: 
   - Next due: **June 28, 2026**. Use ISO VG 46 mineral oil.
   
2. **Vibration Analysis (Monthly / 750 hours)**: 
   - Next due: **July 10, 2026**. Alert threshold is 6.5 mm/s RMS (Outboard casing).
   
3. **Shaft Alignment & Coupling Check (Semi-annually)**: 
   - Completed: May 12, 2026 by J. Doe. Next due: **November 12, 2026**.

4. **Impeller and Seal Overhaul (Biennially / 16,000 hours)**:
   - Current running hours since last rebuild: 12,410. Planned overhaul at 15,000 hours.

> **CRITICAL ALERT:** The outboard bearing temperature is currently at **78.4°C**, which triggers a Warning alarm (limit 75°C). The maintenance agent recommends topping off the lubrication oil reservoir and inspecting the coupling balance *immediately* rather than waiting for the next scheduled block.`,
      confidenceScore: 97,
      agentLogs: [
        'Parsing query for entities: [Pump P-101, Maintenance Schedule]',
        'Searching Qdrant Vector Store... (Matched 12 chunks from OEM_Pump_P-101_Manual.pdf)',
        'Querying Neo4j Knowledge Graph for (EQ-P101)-[MAINTAINED_BY]->()',
        'Retrieved last maintenance job card (J-408 completed on 2026-05-12)',
        'Aggregating real-time telemetry: Bearing temperature 78.4°C is in warning state',
        'Drafting response block using Gemini Pro model context...',
        'Generated final validated answer with 3 citations.'
      ],
      citations: [
        {
          id: 'cit-1',
          title: 'OEM_Pump_P-101_Manual.pdf',
          page: 42,
          section: 'Section 4.2: Lubrication & Operational Limits',
          text: 'Bearings must be lubricated with high-grade ISO VG 46 oil. Normal operational ranges: 40°C to 70°C. Temperature warning trigger point is defined at 75°C; critical trip at 85°C.',
          matchScore: 98
        },
        {
          id: 'cit-2',
          title: 'Pump_P-101_Lubrication_Log_Q1_2026.xlsx',
          page: 1,
          section: 'Tab: Weekly Logs - Line 240',
          text: 'Weekly lubrication flush completed 2026-05-12 by J. Doe. Oil level noted as nominal but nearing lower indicator line. Coupling alignment within 0.02mm tolerance.',
          matchScore: 94
        },
        {
          id: 'cit-3',
          title: 'SOP-402_Emergency_Shutdown_Procedures.pdf',
          page: 12,
          section: 'Section 2.1: Secondary Equipment Checklists',
          text: 'If temperature alarms on Feed Pump P-101 remain in warning status for > 72 hours, output flow must be routed to standby Pump P-102 and isolate the primary pump.',
          matchScore: 82
        }
      ]
    };
  }

  if (normalized.includes('boil') || normalized.includes('b-109')) {
    return {
      content: `### High-Pressure Boiler B-109 Safety Assessment

According to the latest [ASME Boiler Code Section VII](doc-005) and [Boiler_B-109_Annual_Inspection_Report_2025.docx](doc-003):

- **Health Status:** Nominal (**89% Health Score**). Operating hours are 24,100.
- **Critical Violation:** Safety relief valve RV-109 calibration window has **expired by 18 days**. Under Clause 7.4 of the ASME standard, pressure vessels must not operate with uncertified relief hardware.
- **Recommended Remediation:** 
  1. Trigger immediate field lift-pressure check.
  2. Log validation curves to clear safety violation flag.

**Operating Variables:**
- Steam Drum Temperature: **320.1°C** (Max design: 350°C)
- Steam Drum Pressure: **410.2 PSI** (Max design: 450 PSI)
- Vibration signature: **1.2 mm/s RMS** (Nominal)`,
      confidenceScore: 92,
      agentLogs: [
        'Parsing query for entities: [Boiler B-109, Safety/Calibration]',
        'Searching Qdrant Vector Store... (Matched 8 chunks from Boiler Inspection Reports)',
        'Retrieving active compliance regulations from OSHA / ASME docs',
        'Identified high-priority gap: RV-109 calibration lapse',
        'Synthesizing response...',
        'Answer compiled with 2 citations.'
      ],
      citations: [
        {
          id: 'cit-b1',
          title: 'Boiler_B-109_Annual_Inspection_Report_2025.docx',
          page: 4,
          section: 'Section A-3: Auxiliary Relief Valves',
          text: 'Safety valve RV-109 rated at 450 PSI lift pressure. Previous inspection date: June 4, 2025. Calibration validity: 12 months.',
          matchScore: 96
        },
        {
          id: 'cit-b2',
          title: 'OSHA_Title29_Boiler_Pressure_Regulations.pdf',
          page: 82,
          section: 'Part 1910.119 Appendix C',
          text: 'Any pressurized boiler vessel operating above 150 PSI steam pressure must carry verified annually calibrated relief safety lines. Non-compliance results in Class B warnings.',
          matchScore: 91
        }
      ]
    };
  }

  // Fallback dynamic generative response simulator
  return {
    content: `### AI Knowledge Copilot Response for: "${query}"

Based on the parsed search space of **1,420 plant documents**, I have compiled the following summary information:

- **Entity Match:** Searched index for keywords matching *"${query}"*.
- **Summary:** The system has scanned operating logs, P&ID maps, and manufacturer datasheets. No critical shutdown orders are in effect for this search term, but auxiliary records suggest normal operation.
- **SOP References:** Check [SOP-402_Emergency_Shutdown_Procedures.pdf](doc-002) if this query relates to unexpected steam releases or pressure spikes.

If you are querying a specific equipment code (like **Pump P-101** or **Boiler B-109**), please include the precise code for detailed sensor telemetry mapping and real-time maintenance recommendations.`,
    confidenceScore: 85,
    agentLogs: [
      `Tokenizing search query: "${query}"`,
      'Executing keyword weights over Qdrant embeddings',
      'No explicit Neo4j hardware nodes matched directly. Defaulting to vector semantic lookup.',
      'Gathered 4 context chunks from general SOP indices.',
      'Formatted response through Gemini engine.'
    ],
    citations: [
      {
        id: 'cit-gen',
        title: 'SOP-402_Emergency_Shutdown_Procedures.pdf',
        page: 3,
        section: 'General Section 1: Standard Definitions',
        text: 'All operators must ensure general enquiries regarding plant configuration are referenced against standard engineering specifications.',
        matchScore: 78
      }
    ]
  };
};
