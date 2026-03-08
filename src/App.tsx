import React, { useState, useRef, useEffect } from 'react';
import { initialData } from './data/initialData';
import { ResumeData } from './types';
import { ResumePreview } from './components/ResumePreview';
import { Editor } from './components/Editor';
import { Download, FileText, FileType, FileDown, ChevronDown, Loader2, FileJson, Upload, Undo, Redo } from 'lucide-react';
import { exportToTxt, exportToDocx, exportToPdf, exportToJson } from './utils/export';
import { useHistory } from './hooks/useHistory';

function App() {
  const { state: data, set: setData, undo, redo, canUndo, canRedo } = useHistory<ResumeData>(() => {
    const savedData = localStorage.getItem('resumeData');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        // Merge with initialData to ensure new fields are present
        return { 
          ...initialData, 
          ...parsed, 
          fontSizes: { ...initialData.fontSizes, ...(parsed.fontSizes || {}) },
          spacing: { ...initialData.spacing, ...(parsed.spacing || {}) }
        };
      } catch (e) {
        console.error("Failed to parse saved resume data", e);
        return initialData;
      }
    }
    return initialData;
  });

  useEffect(() => {
    localStorage.setItem('resumeData', JSON.stringify(data));
  }, [data]);

  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const parsedData = JSON.parse(content);
        
        // Basic validation to check if it looks like resume data
        if (parsedData.personalInfo && parsedData.sectionOrder) {
          setData({
            ...initialData,
            ...parsedData,
            fontSizes: { ...initialData.fontSizes, ...(parsedData.fontSizes || {}) },
            spacing: { ...initialData.spacing, ...(parsedData.spacing || {}) }
          });
          alert('Resume data imported successfully!');
        } else {
          alert('Invalid resume data format.');
        }
      } catch (error) {
        console.error('Error parsing JSON:', error);
        alert('Failed to parse JSON file.');
      }
    };
    reader.readAsText(file);
    // Reset input value to allow selecting the same file again
    event.target.value = '';
  };

  const handleExport = async (type: 'pdf' | 'docx' | 'txt' | 'json') => {
    setIsExporting(true);
    setIsExportOpen(false);
    try {
      // Small delay to allow UI to update and show loading state if needed
      await new Promise(resolve => setTimeout(resolve, 100));
      
      if (type === 'pdf') await exportToPdf(data);
      if (type === 'docx') await exportToDocx(data);
      if (type === 'txt') exportToTxt(data);
      if (type === 'json') exportToJson(data);
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100 font-sans print:block print:h-auto print:overflow-visible">
      {/* Sidebar Editor - Hidden when printing */}
      <div className="w-[450px] flex-shrink-0 h-full overflow-hidden border-r border-gray-200 bg-white shadow-lg z-10 print:hidden flex flex-col">
        <div className="p-4 bg-gray-900 text-white flex justify-between items-center shadow-md relative z-20">
          <h1 className="font-bold text-lg tracking-tight">Classic CV Builder</h1>
          <div className="flex gap-2">
            <div className="flex bg-gray-800 rounded-md mr-2">
              <button
                onClick={undo}
                disabled={!canUndo}
                className={`p-1.5 text-white hover:bg-gray-700 rounded-l-md transition-colors ${!canUndo ? 'opacity-30 cursor-not-allowed' : ''}`}
                title="Undo"
              >
                <Undo size={16} />
              </button>
              <div className="w-px bg-gray-700"></div>
              <button
                onClick={redo}
                disabled={!canRedo}
                className={`p-1.5 text-white hover:bg-gray-700 rounded-r-md transition-colors ${!canRedo ? 'opacity-30 cursor-not-allowed' : ''}`}
                title="Redo"
              >
                <Redo size={16} />
              </button>
            </div>

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".json"
              className="hidden"
            />
            <button 
              onClick={handleImportClick}
              className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white px-3 py-1.5 rounded text-sm font-medium transition-colors shadow-sm"
              title="Import JSON"
            >
              <Upload size={16} />
              <span className="hidden sm:inline">Import</span>
            </button>

            <div className="relative">
              <button 
                onClick={() => !isExporting && setIsExportOpen(!isExportOpen)}
                disabled={isExporting}
                className={`flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white px-3 py-1.5 rounded text-sm font-medium transition-all ${isExporting ? 'opacity-75 cursor-wait' : ''}`}
              >
                {isExporting ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
                <span>Export</span>
                <ChevronDown size={14} className={`transition-transform duration-200 ${isExportOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isExportOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setIsExportOpen(false)}
                  ></div>
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl py-2 z-50 border border-gray-200 text-gray-800 transform origin-top-right animate-in fade-in zoom-in-95 duration-100">
                    <div className="px-4 py-2 border-b border-gray-100 mb-1">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Download As</p>
                    </div>
                    <button 
                      onClick={() => handleExport('pdf')}
                      className="flex items-center gap-3 w-full px-4 py-2.5 text-sm hover:bg-gray-50 text-left transition-colors group"
                    >
                      <div className="p-1.5 bg-red-50 text-red-600 rounded group-hover:bg-red-100 transition-colors">
                        <FileDown size={18} />
                      </div>
                      <div>
                        <span className="font-medium block text-gray-900">PDF Document</span>
                        <span className="text-xs text-gray-500">Best for sharing</span>
                      </div>
                    </button>
                    <button 
                      onClick={() => handleExport('docx')}
                      className="flex items-center gap-3 w-full px-4 py-2.5 text-sm hover:bg-gray-50 text-left transition-colors group"
                    >
                      <div className="p-1.5 bg-blue-50 text-blue-600 rounded group-hover:bg-blue-100 transition-colors">
                        <FileType size={18} />
                      </div>
                      <div>
                        <span className="font-medium block text-gray-900">Word Document</span>
                        <span className="text-xs text-gray-500">Editable format</span>
                      </div>
                    </button>
                    <button 
                      onClick={() => handleExport('txt')}
                      className="flex items-center gap-3 w-full px-4 py-2.5 text-sm hover:bg-gray-50 text-left transition-colors group"
                    >
                      <div className="p-1.5 bg-gray-100 text-gray-600 rounded group-hover:bg-gray-200 transition-colors">
                        <FileText size={18} />
                      </div>
                      <div>
                        <span className="font-medium block text-gray-900">Plain Text</span>
                        <span className="text-xs text-gray-500">Raw content</span>
                      </div>
                    </button>
                    <button 
                      onClick={() => handleExport('json')}
                      className="flex items-center gap-3 w-full px-4 py-2.5 text-sm hover:bg-gray-50 text-left transition-colors group"
                    >
                      <div className="p-1.5 bg-yellow-50 text-yellow-600 rounded group-hover:bg-yellow-100 transition-colors">
                        <FileJson size={18} />
                      </div>
                      <div>
                        <span className="font-medium block text-gray-900">JSON Data</span>
                        <span className="text-xs text-gray-500">Full data backup</span>
                      </div>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
        <Editor data={data} onChange={setData} />
      </div>

      {/* Main Preview Area */}
      <div 
        className="flex-1 h-full overflow-auto bg-gray-200 p-8 print:p-0 print:overflow-visible print:h-auto print:block"
        onClick={() => setIsExportOpen(false)}
      >
        <div className="max-w-max mx-auto print:max-w-none print:mx-0">
          <div ref={previewRef}>
            <ResumePreview data={data} onChange={setData} />
          </div>
        </div>
        <div className="text-center mt-8 text-gray-500 text-sm print:hidden pb-8">
          <p>Pro Tip: Click on any text in the preview to edit it directly! Use "Save as PDF" in the print dialog.</p>
        </div>
      </div>
    </div>
  );
}

export default App;
