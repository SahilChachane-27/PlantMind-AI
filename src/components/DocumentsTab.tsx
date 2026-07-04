import { useState } from 'react';
import { 
  UploadCloud, FileText, CheckCircle, Search, Trash2, 
  RefreshCw, Filter, ShieldAlert, ArrowUpRight, GitPullRequest
} from 'lucide-react';
import type { DocumentFile } from '../types';

interface DocumentsTabProps {
  documents: DocumentFile[];
  onUploadDocument: (file: { name: string; size: string; category: string; type: string }) => void;
  onDeleteDocument: (id: string) => void;
}

export default function DocumentsTab({ documents, onUploadDocument, onDeleteDocument }: DocumentsTabProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [dragActive, setDragActive] = useState(false);
  
  // Simulated upload state
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadFileName, setUploadFileName] = useState('');
  const [uploadPhase, setUploadPhase] = useState<'uploading' | 'ocr' | 'embedding' | 'complete'>('uploading');

  const categories = ['All', 'Manual', 'SOP', 'Maintenance', 'Compliance', 'Report'];

  const filteredDocs = documents.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doc.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      triggerSimulatedUpload(file.name, (file.size / 1024 / 1024).toFixed(1) + ' MB');
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      triggerSimulatedUpload(file.name, (file.size / 1024 / 1024).toFixed(1) + ' MB');
    }
  };

  const triggerSimulatedUpload = (name: string, size: string) => {
    setIsUploading(true);
    setUploadFileName(name);
    setUploadProgress(0);
    setUploadPhase('uploading');

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 5;
      if (currentProgress <= 40) {
        setUploadProgress(currentProgress);
        setUploadPhase('uploading');
      } else if (currentProgress <= 75) {
        setUploadProgress(currentProgress);
        setUploadPhase('ocr');
      } else if (currentProgress < 100) {
        setUploadProgress(currentProgress);
        setUploadPhase('embedding');
      } else {
        clearInterval(interval);
        setUploadProgress(100);
        setUploadPhase('complete');
        setTimeout(() => {
          setIsUploading(false);
          // Add to state
          onUploadDocument({
            name,
            size,
            category: name.includes('SOP') ? 'SOP' : name.includes('Manual') ? 'Manual' : 'Report',
            type: name.split('.').pop()?.toUpperCase() || 'PDF'
          });
        }, 1000);
      }
    }, 150);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Upload Zone & Versioning Panels Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Drag and Drop Zone */}
        <div className="lg:col-span-8 space-y-4">
          <h3 className="font-display font-bold text-lg text-slate-100">Document Intake Center</h3>
          
          <div 
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-all min-h-[220px] ${
              dragActive 
                ? 'border-brand-500 bg-brand-500/5' 
                : 'border-slate-800 bg-slate-900/20 hover:border-slate-700'
            }`}
          >
            {isUploading ? (
              <div className="space-y-4 w-full max-w-md">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-slate-200">{uploadFileName}</span>
                  <span className="font-mono text-brand-400">
                    {uploadPhase === 'uploading' && `Uploading... ${uploadProgress}%`}
                    {uploadPhase === 'ocr' && `OCR Extraction... ${uploadProgress}%`}
                    {uploadPhase === 'embedding' && `Vectorizing & Indexing... ${uploadProgress}%`}
                    {uploadPhase === 'complete' && 'Indexing Successful!'}
                  </span>
                </div>
                
                <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden border border-slate-700">
                  <div 
                    className="bg-brand-500 h-full rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>

                <div className="text-[10px] text-slate-500 font-mono">
                  {uploadPhase === 'uploading' && 'Transferring bits to secure landing bucket...'}
                  {uploadPhase === 'ocr' && 'Analyzing structural document layouts & reading scan text...'}
                  {uploadPhase === 'embedding' && 'Tokenizing text chunks and embedding in Qdrant & Neo4j graph...'}
                  {uploadPhase === 'complete' && 'Updating global knowledge query boundaries.'}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-full bg-slate-800/80 flex items-center justify-center text-slate-400 mx-auto">
                  <UploadCloud className="w-6 h-6 text-brand-400" />
                </div>
                <div className="text-sm">
                  <label className="font-semibold text-brand-400 cursor-pointer hover:text-brand-300">
                    Upload a file
                    <input 
                      type="file" 
                      className="hidden" 
                      onChange={handleFileInput} 
                      accept=".pdf,.docx,.xlsx,.xls,.png,.jpg" 
                    />
                  </label>
                  <span className="text-slate-400"> or drag and drop here</span>
                </div>
                <p className="text-[11px] text-slate-500">
                  Supports PDF, DOCX, XLSX, and PNG OCR scan engines (Max size 50MB)
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Document Versioning Info */}
        <div className="lg:col-span-4 p-6 rounded-2xl glass border border-slate-800/80 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-1.5">
              <GitPullRequest className="w-4 h-4 text-indigo-400" /> Document Version Control
            </h4>
            <p className="text-xs text-slate-450 leading-relaxed font-light mb-4">
              PlantMind AI enforces vector tag constraints. When uploading manuals, uploading files with matching equipment tags will register as a version bump.
            </p>
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[11px] bg-slate-950 p-2 rounded-lg border border-slate-900">
                <span className="text-slate-300 font-semibold font-mono">P-101 OEM Manual</span>
                <span className="text-emerald-400 font-bold bg-emerald-950/40 px-1.5 py-0.5 rounded border border-emerald-900/30 text-[10px]">
                  v2.4 (Active)
                </span>
              </div>
              <div className="flex justify-between items-center text-[11px] bg-slate-950 p-2 rounded-lg border border-slate-900 opacity-60">
                <span className="text-slate-300 font-semibold font-mono">P-101 OEM Manual</span>
                <span className="text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded text-[10px]">
                  v2.3 (Archived)
                </span>
              </div>
            </div>
          </div>

          <div className="text-[10px] text-slate-500 border-t border-slate-800/80 pt-4 mt-4 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-500 flex-shrink-0" />
            <span>Rollback settings restrict modifications to Authorized Reliability Admins.</span>
          </div>
        </div>

      </div>

      {/* Database Document List Table */}
      <div className="space-y-4">
        
        {/* Filters and Search toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900/40 border border-slate-800/80 p-4 rounded-xl">
          
          {/* Search */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search documents or authors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 border border-slate-850 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500/70"
            />
          </div>

          {/* Filter Chips */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs text-slate-500 mr-2 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Category:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                  selectedCategory === cat 
                    ? 'bg-brand-500/10 text-brand-300 border border-brand-500/30' 
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Documents Table */}
        <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950 text-slate-450">
                  <th className="p-4 font-semibold">Document Title</th>
                  <th className="p-4 font-semibold">File Details</th>
                  <th className="p-4 font-semibold">Uploader / Author</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850">
                {filteredDocs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-slate-500">
                      No documents found matching search criteria.
                    </td>
                  </tr>
                ) : (
                  filteredDocs.map((doc) => (
                    <tr key={doc.id} className="hover:bg-slate-900/30 text-slate-350">
                      
                      {/* Name & Tag */}
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-brand-500/5 border border-brand-500/15 flex items-center justify-center text-brand-400">
                            <FileText className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="font-semibold text-slate-200">{doc.name}</div>
                            <div className="text-[10px] text-slate-500 font-mono mt-0.5">ID: {doc.id}</div>
                          </div>
                        </div>
                      </td>

                      {/* File Details */}
                      <td className="p-4">
                        <div className="space-y-0.5">
                          <div>Size: <span className="font-mono text-slate-400">{doc.size}</span></div>
                          <div className="text-[10px] text-slate-500">Tag: <span className="text-indigo-400 font-mono">{doc.category}</span></div>
                        </div>
                      </td>

                      {/* Author */}
                      <td className="p-4">
                        <div className="space-y-0.5">
                          <div className="text-slate-200">{doc.author}</div>
                          <div className="text-[10px] text-slate-500 font-mono">Uploaded: {doc.uploadDate}</div>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="p-4">
                        {doc.status === 'indexed' ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-900/30">
                            <CheckCircle className="w-3 h-3" /> Indexed (Active)
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-400 bg-amber-950/40 px-2 py-0.5 rounded border border-amber-900/30 animate-pulse">
                            <RefreshCw className="w-3 h-3" /> Processing
                          </span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            onClick={() => alert(`View details for ${doc.name} (Simulation)`)}
                            className="p-1.5 hover:bg-slate-800 hover:text-slate-200 rounded text-slate-500 transition-all"
                            title="Inspect metadata details"
                          >
                            <ArrowUpRight className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => onDeleteDocument(doc.id)}
                            className="p-1.5 hover:bg-rose-950 hover:text-rose-400 rounded text-slate-500 transition-all"
                            title="Delete file"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>

                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}
