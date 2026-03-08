import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Eye, EyeOff, GripVertical, Trash2 } from 'lucide-react';

interface SortableSectionItemProps {
  id: string;
  label: string;
  isVisible: boolean;
  isCustom: boolean;
  onToggleVisibility: () => void;
  onRemove?: () => void;
}

export const SortableSectionItem: React.FC<SortableSectionItemProps> = ({
  id,
  label,
  isVisible,
  isCustom,
  onToggleVisibility,
  onRemove,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : 1,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center justify-between p-3 border rounded-md mb-2 bg-white shadow-sm ${
        !isVisible ? 'bg-gray-50' : ''
      }`}
    >
      <div className="flex items-center gap-3">
        <button
          className="cursor-grab text-gray-400 hover:text-gray-600 active:cursor-grabbing"
          {...attributes}
          {...listeners}
        >
          <GripVertical size={16} />
        </button>
        
        <button
          onClick={onToggleVisibility}
          className={`p-1 rounded transition-colors ${
            isVisible ? 'text-gray-600 hover:bg-gray-100' : 'text-gray-400 hover:bg-gray-200'
          }`}
          title={isVisible ? "Hide Section" : "Show Section"}
        >
          {isVisible ? <Eye size={16} /> : <EyeOff size={16} />}
        </button>

        <span className={`text-sm font-medium ${!isVisible && 'line-through text-gray-500'}`}>
          {label}
        </span>
        
        {isCustom && (
          <span className="text-[10px] bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded font-medium">
            Custom
          </span>
        )}
      </div>

      {isCustom && onRemove && (
        <button
          onClick={onRemove}
          className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
          title="Delete Section"
        >
          <Trash2 size={14} />
        </button>
      )}
    </div>
  );
};
