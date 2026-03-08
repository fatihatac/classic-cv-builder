import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Trash2 } from 'lucide-react';

interface EditorSectionProps {
  title: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  className?: string;
  actions?: React.ReactNode;
}

export const EditorSection: React.FC<EditorSectionProps> = ({ 
  title, 
  isOpen, 
  onToggle, 
  children, 
  className = '',
  actions
}) => {
  return (
    <div className={`border rounded-lg overflow-hidden bg-white shadow-sm ${className}`}>
      <div 
        className={`w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors ${isOpen ? 'border-b border-gray-200' : ''}`}
      >
        <button 
          onClick={onToggle}
          className="flex-1 flex items-center justify-between text-left font-medium text-gray-800"
        >
          <div className="flex items-center gap-2">
            {title}
          </div>
          <div className="flex items-center gap-2">
            {actions && <div onClick={(e) => e.stopPropagation()}>{actions}</div>}
            {isOpen ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
          </div>
        </button>
      </div>
      
      {isOpen && (
        <div className="p-4 space-y-4 bg-white animate-in slide-in-from-top-2 duration-200">
          {children}
        </div>
      )}
    </div>
  );
};

interface EditorItemProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  onRemove?: () => void;
  defaultOpen?: boolean;
  className?: string;
}

export const EditorItem: React.FC<EditorItemProps> = ({ 
  title, 
  subtitle,
  children, 
  onRemove, 
  defaultOpen = false,
  className = '' 
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={`border rounded-md bg-white overflow-hidden ${className}`}>
      <div className="flex items-center justify-between p-3 bg-gray-50 border-b border-gray-100">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="flex-1 flex items-center gap-3 text-left"
        >
          <div className="flex items-center justify-center w-5 h-5 rounded-full bg-white border border-gray-200 text-gray-400">
            {isOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </div>
          <div className="flex flex-col">
            <span className="font-medium text-sm text-gray-800">{title || 'New Item'}</span>
            {subtitle && <span className="text-xs text-gray-500">{subtitle}</span>}
          </div>
        </button>
        
        {onRemove && (
          <button 
            onClick={(e) => {
              e.stopPropagation();
              if (window.confirm('Are you sure you want to remove this item?')) {
                onRemove();
              }
            }}
            className="ml-2 text-gray-400 hover:text-red-500 hover:bg-red-50 p-1.5 rounded transition-colors"
            title="Remove item"
          >
            <Trash2 size={14} />
          </button>
        )}
      </div>
      
      {isOpen && (
        <div className="p-3 space-y-3 bg-white border-t border-gray-100">
          {children}
        </div>
      )}
    </div>
  );
};
