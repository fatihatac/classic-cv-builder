import React from 'react';
import { ResumeData } from '../types';
import { 
  Plus, Trash2, ChevronDown, ChevronUp, ArrowUp, ArrowDown, Eye, EyeOff,
  User, MapPin, Phone, Mail, Linkedin, Globe, AlignLeft, AlignCenter, AlignRight, Github, Twitter
} from 'lucide-react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { SortableSectionItem } from './SortableSectionItem';
import { EditorSection, EditorItem } from './EditorSection';

interface EditorProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

export const Editor: React.FC<EditorProps> = ({ data, onChange }) => {
  const [activeSection, setActiveSection] = React.useState<string | null>('personal');

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: any) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      const oldIndex = data.sectionOrder.indexOf(active.id);
      const newIndex = data.sectionOrder.indexOf(over.id);

      const newOrder = [...data.sectionOrder];
      newOrder.splice(oldIndex, 1);
      newOrder.splice(newIndex, 0, active.id);

      onChange({ ...data, sectionOrder: newOrder });
    }
  };

  const updatePersonalInfo = (field: keyof ResumeData['personalInfo'], value: string) => {
    onChange({
      ...data,
      personalInfo: { ...data.personalInfo, [field]: value }
    });
  };

  const updateArrayItem = (section: 'summary' | 'coursework' | 'certifications', index: number, value: string) => {
    const newArray = [...data[section]];
    newArray[index] = value;
    onChange({ ...data, [section]: newArray });
  };

  const addArrayItem = (section: 'summary' | 'coursework' | 'certifications') => {
    onChange({ ...data, [section]: [...data[section], ''] });
  };

  const removeArrayItem = (section: 'summary' | 'coursework' | 'certifications', index: number) => {
    const newArray = [...data[section]];
    newArray.splice(index, 1);
    onChange({ ...data, [section]: newArray });
  };

  const toggleSection = (section: string) => {
    setActiveSection(activeSection === section ? null : section);
  };

  const moveSection = (index: number, direction: 'up' | 'down') => {
    const newOrder = [...data.sectionOrder];
    if (direction === 'up' && index > 0) {
      [newOrder[index], newOrder[index - 1]] = [newOrder[index - 1], newOrder[index]];
    } else if (direction === 'down' && index < newOrder.length - 1) {
      [newOrder[index], newOrder[index + 1]] = [newOrder[index + 1], newOrder[index]];
    }
    onChange({ ...data, sectionOrder: newOrder });
  };

  const toggleSectionVisibility = (key: string) => {
    const current = data.sectionSettings?.[key]?.isVisible ?? true;
    onChange({
      ...data,
      sectionSettings: {
        ...data.sectionSettings,
        [key]: { ...data.sectionSettings?.[key], isVisible: !current }
      }
    });
  };

  const addCustomSection = () => {
    const id = `custom-${Date.now()}`;
    const newSection = { id, title: 'New Section', items: [''] };
    onChange({
      ...data,
      customSections: [...(data.customSections || []), newSection],
      sectionOrder: [...data.sectionOrder, id],
      sectionSettings: {
        ...data.sectionSettings,
        [id]: { showBulletPoints: true, isVisible: true }
      },
      sectionTitles: {
        ...data.sectionTitles,
        [id]: 'New Section'
      }
    });
  };

  const removeCustomSection = (id: string) => {
    const newCustomSections = data.customSections?.filter(s => s.id !== id) || [];
    const newSectionOrder = data.sectionOrder.filter(s => s !== id);
    const { [id]: removedSetting, ...newSectionSettings } = data.sectionSettings || {};
    const { [id]: removedTitle, ...newSectionTitles } = data.sectionTitles || {};

    onChange({
      ...data,
      customSections: newCustomSections,
      sectionOrder: newSectionOrder,
      sectionSettings: newSectionSettings,
      sectionTitles: newSectionTitles
    });
  };

  const updateCustomSectionItem = (sectionId: string, itemIndex: number, value: string) => {
    const newCustomSections = data.customSections?.map(section => {
      if (section.id === sectionId) {
        const newItems = [...section.items];
        newItems[itemIndex] = value;
        return { ...section, items: newItems };
      }
      return section;
    });
    onChange({ ...data, customSections: newCustomSections || [] });
  };

  const addCustomSectionItem = (sectionId: string) => {
    const newCustomSections = data.customSections?.map(section => {
      if (section.id === sectionId) {
        return { ...section, items: [...section.items, ''] };
      }
      return section;
    });
    onChange({ ...data, customSections: newCustomSections || [] });
  };

  const removeCustomSectionItem = (sectionId: string, itemIndex: number) => {
    const newCustomSections = data.customSections?.map(section => {
      if (section.id === sectionId) {
        const newItems = [...section.items];
        newItems.splice(itemIndex, 1);
        return { ...section, items: newItems };
      }
      return section;
    });
    onChange({ ...data, customSections: newCustomSections || [] });
  };

  const getSectionLabel = (key: string) => {
    return data.sectionTitles?.[key] || key;
  };

  const updateSectionTitle = (key: string, value: string) => {
    onChange({
      ...data,
      sectionTitles: { ...data.sectionTitles, [key]: value }
    });
  };

  const toggleBulletPoints = (key: string) => {
    const current = data.sectionSettings?.[key]?.showBulletPoints ?? true;
    onChange({
      ...data,
      sectionSettings: {
        ...data.sectionSettings,
        [key]: { ...data.sectionSettings?.[key], showBulletPoints: !current }
      }
    });
  };

  const addCustomField = () => {
    const newField = { id: Date.now().toString(), icon: 'globe', value: '' };
    onChange({
      ...data,
      personalInfo: {
        ...data.personalInfo,
        customFields: [...(data.personalInfo.customFields || []), newField]
      }
    });
  };

  const updateCustomField = (index: number, field: 'value' | 'link' | 'icon', value: string) => {
    const newFields = [...(data.personalInfo.customFields || [])];
    newFields[index] = { ...newFields[index], [field]: value };
    onChange({
      ...data,
      personalInfo: { ...data.personalInfo, customFields: newFields }
    });
  };

  const removeCustomField = (index: number) => {
    const newFields = [...(data.personalInfo.customFields || [])];
    newFields.splice(index, 1);
    onChange({
      ...data,
      personalInfo: { ...data.personalInfo, customFields: newFields }
    });
  };

  const fontOptions = [
    { value: 'serif', label: 'Times New Roman (Serif)' },
    { value: 'georgia', label: 'Georgia (Serif)' },
    { value: 'merriweather', label: 'Merriweather (Serif)' },
    { value: 'playfair', label: 'Playfair Display (Serif)' },
    { value: 'lora', label: 'Lora (Serif)' },
    { value: 'bitter', label: 'Bitter (Serif)' },
    { value: 'sans', label: 'Inter (Sans-serif)' },
    { value: 'arial', label: 'Arial (Sans-serif)' },
    { value: 'calibri', label: 'Calibri (Sans-serif)' },
    { value: 'roboto', label: 'Roboto (Sans-serif)' },
    { value: 'opensans', label: 'Open Sans (Sans-serif)' },
    { value: 'lato', label: 'Lato (Sans-serif)' },
    { value: 'montserrat', label: 'Montserrat (Sans-serif)' },
    { value: 'oswald', label: 'Oswald (Sans-serif)' },
    { value: 'raleway', label: 'Raleway (Sans-serif)' },
    { value: 'poppins', label: 'Poppins (Sans-serif)' },
    { value: 'nunito', label: 'Nunito (Sans-serif)' },
    { value: 'sourcesans', label: 'Source Sans Pro (Sans-serif)' },
    { value: 'mono', label: 'JetBrains Mono (Monospace)' },
    { value: 'firacode', label: 'Fira Code (Monospace)' },
    { value: 'inconsolata', label: 'Inconsolata (Monospace)' },
  ];

  return (
    <div className="h-full overflow-y-auto bg-white border-r border-gray-200 p-6 space-y-6">
      <div className="pb-4 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-800">CV Editor</h2>
        <p className="text-sm text-gray-500">Edit your details to update the preview.</p>
      </div>

      {/* Font Selection */}
      <EditorSection 
        title="Font Settings" 
        isOpen={activeSection === 'font'} 
        onToggle={() => toggleSection('font')}
      >
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Font Family</label>
          <select 
            value={data.font || 'serif'}
            onChange={(e) => onChange({ ...data, font: e.target.value })}
            className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          >
            {/* ... options ... */}
            <optgroup label="Serif">
              <option value="serif">Times New Roman</option>
              <option value="georgia">Georgia</option>
              <option value="merriweather">Merriweather</option>
              <option value="playfair">Playfair Display</option>
              <option value="lora">Lora</option>
              <option value="bitter">Bitter</option>
              <option value="tinos">Tinos</option>
            </optgroup>
            <optgroup label="Sans-serif">
              <option value="sans">Inter</option>
              <option value="arial">Arial</option>
              <option value="calibri">Calibri</option>
              <option value="roboto">Roboto</option>
              <option value="opensans">Open Sans</option>
              <option value="lato">Lato</option>
              <option value="montserrat">Montserrat</option>
              <option value="oswald">Oswald</option>
              <option value="raleway">Raleway</option>
              <option value="poppins">Poppins</option>
              <option value="nunito">Nunito</option>
              <option value="sourcesans">Source Sans Pro</option>
              <option value="arimo">Arimo</option>
            </optgroup>
            <optgroup label="Monospace">
              <option value="mono">JetBrains Mono</option>
              <option value="firacode">Fira Code</option>
              <option value="inconsolata">Inconsolata</option>
            </optgroup>
          </select>
        </div>
        
        <div className="space-y-3 pt-2 border-t border-gray-100">
          <div className="bg-blue-50 text-blue-800 p-2 rounded text-[10px] mb-2">
            <p><strong>Note:</strong> All fonts now support Turkish characters (İ, ı, ğ, ş, etc.) in PDF export.</p>
          </div>
          <label className="block text-xs font-medium text-gray-700">Font Sizes (pt)</label>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] text-gray-500 mb-1">Name</label>
              <input 
                type="number" 
                step="0.5"
                min="0"
                value={data.fontSizes?.name ?? 22}
                onChange={(e) => onChange({ 
                  ...data, 
                  fontSizes: { ...data.fontSizes, name: parseFloat(e.target.value) } 
                })}
                className="w-full p-2 border rounded text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-500 mb-1">Headings</label>
              <input 
                type="number" 
                step="0.5"
                min="0"
                value={data.fontSizes?.headings ?? 14}
                onChange={(e) => onChange({ 
                  ...data, 
                  fontSizes: { ...data.fontSizes, headings: parseFloat(e.target.value) } 
                })}
                className="w-full p-2 border rounded text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-500 mb-1">Subheadings</label>
              <input 
                type="number" 
                step="0.5"
                min="0"
                value={data.fontSizes?.subheadings ?? 11}
                onChange={(e) => onChange({ 
                  ...data, 
                  fontSizes: { ...data.fontSizes, subheadings: parseFloat(e.target.value) } 
                })}
                className="w-full p-2 border rounded text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-500 mb-1">Body Text</label>
              <input 
                type="number" 
                step="0.5"
                min="0"
                value={data.fontSizes?.body ?? 10.5}
                onChange={(e) => onChange({ 
                  ...data, 
                  fontSizes: { ...data.fontSizes, body: parseFloat(e.target.value) } 
                })}
                className="w-full p-2 border rounded text-sm"
              />
            </div>
          </div>
        </div>

        <div className="space-y-3 pt-2 border-t border-gray-100">
          <label className="block text-xs font-medium text-gray-700">Spacing</label>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] text-gray-500 mb-1">Section Spacing</label>
              <div className="relative">
                <input 
                  type="number" 
                  step="0.1"
                  min="0"
                  value={data.spacing?.section ?? 10}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    onChange({ 
                      ...data, 
                      spacing: { 
                        ...data.spacing,
                        section: isNaN(val) ? 0 : val
                      } 
                    });
                  }}
                  className="w-full p-2 border rounded text-sm pr-8"
                />
                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none">mm</span>
              </div>
            </div>
            <div>
              <label className="block text-[10px] text-gray-500 mb-1">Item Spacing</label>
              <div className="relative">
                <input 
                  type="number" 
                  step="0.1"
                  min="0"
                  value={data.spacing?.item ?? 2}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    onChange({ 
                      ...data, 
                      spacing: { 
                        ...data.spacing,
                        item: isNaN(val) ? 0 : val
                      } 
                    });
                  }}
                  className="w-full p-2 border rounded text-sm pr-8"
                />
                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none">mm</span>
              </div>
            </div>
            <div>
              <label className="block text-[10px] text-gray-500 mb-1">Title Bottom Spacing</label>
              <div className="relative">
                <input 
                  type="number" 
                  step="0.1"
                  min="0"
                  value={data.spacing?.titleBottom ?? 2}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    onChange({ 
                      ...data, 
                      spacing: { 
                        ...data.spacing,
                        titleBottom: isNaN(val) ? 0 : val
                      } 
                    });
                  }}
                  className="w-full p-2 border rounded text-sm pr-8"
                />
                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none">mm</span>
              </div>
            </div>
            <div>
              <label className="block text-[10px] text-gray-500 mb-1">Bullet Spacing</label>
              <div className="relative">
                <input 
                  type="number" 
                  step="0.1"
                  min="0"
                  value={data.spacing?.bullet ?? 1}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    onChange({ 
                      ...data, 
                      spacing: { 
                        ...data.spacing,
                        bullet: isNaN(val) ? 0 : val
                      } 
                    });
                  }}
                  className="w-full p-2 border rounded text-sm pr-8"
                />
                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none">mm</span>
              </div>
            </div>
            <div>
              <label className="block text-[10px] text-gray-500 mb-1">Header Bottom</label>
              <div className="relative">
                <input 
                  type="number" 
                  step="0.1"
                  min="0"
                  value={data.spacing?.headerBottom ?? 5}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    onChange({ 
                      ...data, 
                      spacing: { 
                        ...data.spacing,
                        headerBottom: isNaN(val) ? 0 : val
                      } 
                    });
                  }}
                  className="w-full p-2 border rounded text-sm pr-8"
                />
                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none">mm</span>
              </div>
            </div>
            <div>
              <label className="block text-[10px] text-gray-500 mb-1">Name Bottom</label>
              <div className="relative">
                <input 
                  type="number" 
                  step="0.1"
                  min="0"
                  value={data.spacing?.nameBottom ?? 2}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    onChange({ 
                      ...data, 
                      spacing: { 
                        ...data.spacing,
                        nameBottom: isNaN(val) ? 0 : val
                      } 
                    });
                  }}
                  className="w-full p-2 border rounded text-sm pr-8"
                />
                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none">mm</span>
              </div>
            </div>
            <div>
              <label className="block text-[10px] text-gray-500 mb-1">Contact Gap</label>
              <div className="relative">
                <input 
                  type="number" 
                  step="0.1"
                  min="0"
                  value={data.spacing?.contactGap ?? 4}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    onChange({ 
                      ...data, 
                      spacing: { 
                        ...data.spacing,
                        contactGap: isNaN(val) ? 0 : val
                      } 
                    });
                  }}
                  className="w-full p-2 border rounded text-sm pr-8"
                />
                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none">mm</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-2 border-t border-gray-100">
          <label className="flex items-center gap-2 cursor-pointer">
            <input 
              type="checkbox"
              checked={data.enableBackgroundGraphics ?? true}
              onChange={(e) => onChange({ ...data, enableBackgroundGraphics: e.target.checked })}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-xs font-medium text-gray-700">Enable Background Graphics (PDF)</span>
          </label>
          <p className="text-[10px] text-gray-500 mt-1 ml-5">
            Ensures colors and background elements are preserved in PDF exports.
          </p>
        </div>
      </EditorSection>

      {/* Section Settings */}
      <EditorSection 
        title="Section Settings" 
        isOpen={activeSection === 'sectionSettings'} 
        onToggle={() => toggleSection('sectionSettings')}
      >
        {data.sectionOrder.map((sectionKey) => (
          <div key={sectionKey} className="border-b border-gray-100 pb-3 last:border-0 last:pb-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium capitalize">{sectionKey}</span>
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox"
                  checked={data.sectionSettings?.[sectionKey]?.showBulletPoints ?? true}
                  onChange={() => toggleBulletPoints(sectionKey)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-xs text-gray-500">Bullets</span>
              </label>
            </div>
            <input 
              type="text" 
              value={data.sectionTitles?.[sectionKey] || sectionKey}
              onChange={(e) => updateSectionTitle(sectionKey, e.target.value)}
              className="w-full p-2 border rounded text-sm"
              placeholder="Section Title"
            />
          </div>
        ))}
      </EditorSection>

      {/* Custom Sections */}
      {data.customSections?.map((section) => (
        <EditorSection
          key={section.id}
          title={
            <div className="flex items-center gap-2">
              <span>{data.sectionTitles?.[section.id] || section.title}</span>
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">Custom</span>
            </div>
          }
          isOpen={activeSection === section.id}
          onToggle={() => toggleSection(section.id)}
        >
          <div className="mb-4">
            <label className="block text-xs font-medium text-gray-700 mb-1">Section Title</label>
            <input 
              type="text" 
              value={data.sectionTitles?.[section.id] || section.title}
              onChange={(e) => updateSectionTitle(section.id, e.target.value)}
              className="w-full p-2 border rounded text-sm"
            />
          </div>
          
          <label className="block text-xs font-medium text-gray-700 mb-1">Content Items</label>
          {section.items.map((item, index) => (
            <div key={index} className="flex gap-2">
              <textarea 
                value={item}
                onChange={(e) => updateCustomSectionItem(section.id, index, e.target.value)}
                className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none min-h-[60px]"
              />
              <button 
                onClick={() => removeCustomSectionItem(section.id, index)}
                className="text-red-500 hover:bg-red-50 p-2 rounded self-start"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
          <div className="flex justify-between pt-2">
            <button 
              onClick={() => addCustomSectionItem(section.id)}
              className="flex items-center gap-2 text-sm text-blue-600 font-medium hover:text-blue-800"
            >
              <Plus size={16} /> Add Item
            </button>
            <button 
              onClick={() => removeCustomSection(section.id)}
              className="flex items-center gap-2 text-sm text-red-600 font-medium hover:text-red-800"
            >
              <Trash2 size={16} /> Delete Section
            </button>
          </div>
        </EditorSection>
      ))}

      <button 
        onClick={addCustomSection}
        className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-colors flex justify-center items-center gap-2 font-medium"
      >
        <Plus size={18} /> Add Custom Section
      </button>
      <EditorSection 
        title="Reorder & Manage Sections" 
        isOpen={activeSection === 'reorder'} 
        onToggle={() => toggleSection('reorder')}
      >
        <DndContext 
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext 
            items={data.sectionOrder}
            strategy={verticalListSortingStrategy}
          >
            {data.sectionOrder.map((sectionKey) => {
              const isCustom = sectionKey.startsWith('custom-');
              const isVisible = data.sectionSettings?.[sectionKey]?.isVisible ?? true;
              
              return (
                <SortableSectionItem
                  key={sectionKey}
                  id={sectionKey}
                  label={getSectionLabel(sectionKey)}
                  isVisible={isVisible}
                  isCustom={isCustom}
                  onToggleVisibility={() => toggleSectionVisibility(sectionKey)}
                  onRemove={isCustom ? () => removeCustomSection(sectionKey) : undefined}
                />
              );
            })}
          </SortableContext>
        </DndContext>
      </EditorSection>

      {/* Personal Info */}
      <EditorSection 
        title="Personal Information" 
        isOpen={activeSection === 'personal'} 
        onToggle={() => toggleSection('personal')}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="col-span-1 md:col-span-2">
            <label className="block text-xs font-medium text-gray-700 mb-1">Full Name</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User size={14} className="text-gray-400" />
              </div>
              <input 
                type="text" 
                value={data.personalInfo.fullName}
                onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
                className="w-full pl-9 p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="John Doe"
              />
            </div>
          </div>

          <div className="col-span-1 md:col-span-2">
            <label className="block text-xs font-medium text-gray-700 mb-1">Location</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MapPin size={14} className="text-gray-400" />
              </div>
              <input 
                type="text" 
                value={data.personalInfo.location}
                onChange={(e) => updatePersonalInfo('location', e.target.value)}
                className="w-full pl-9 p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="City, Country"
              />
            </div>
          </div>
        </div>
        
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Header Alignment</label>
          <div className="flex bg-gray-100 p-1 rounded-md">
            {['left', 'center', 'right'].map((align) => (
              <button
                key={align}
                onClick={() => updatePersonalInfo('headerAlign', align)}
                className={`flex-1 py-1.5 px-2 text-xs rounded capitalize flex items-center justify-center gap-2 transition-all ${
                  (data.personalInfo.headerAlign || 'center') === align
                    ? 'bg-white text-blue-600 shadow-sm font-medium'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                title={`Align ${align}`}
              >
                {align === 'left' && <AlignLeft size={14} />}
                {align === 'center' && <AlignCenter size={14} />}
                {align === 'right' && <AlignRight size={14} />}
                <span className="hidden sm:inline">{align}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Phone</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Phone size={14} className="text-gray-400" />
              </div>
              <input 
                type="text" 
                value={data.personalInfo.phone}
                onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                className="w-full pl-9 p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="+1 234 567 890"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail size={14} className="text-gray-400" />
              </div>
              <input 
                type="text" 
                value={data.personalInfo.email}
                onChange={(e) => updatePersonalInfo('email', e.target.value)}
                className="w-full pl-9 p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="john@example.com"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">LinkedIn (URL)</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Linkedin size={14} className="text-gray-400" />
              </div>
              <input 
                type="text" 
                value={data.personalInfo.linkedin}
                onChange={(e) => updatePersonalInfo('linkedin', e.target.value)}
                className="w-full pl-9 p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="linkedin.com/in/john"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Portfolio (URL)</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Globe size={14} className="text-gray-400" />
              </div>
              <input 
                type="text" 
                value={data.personalInfo.portfolio}
                onChange={(e) => updatePersonalInfo('portfolio', e.target.value)}
                className="w-full pl-9 p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="portfolio.com"
              />
            </div>
          </div>
        </div>

        {/* Custom Fields */}
        <div className="pt-4 border-t border-gray-100">
          <div className="flex justify-between items-center mb-3">
            <label className="block text-xs font-medium text-gray-700">Custom Fields</label>
            <button 
              onClick={addCustomField}
              className="text-xs flex items-center gap-1 text-blue-600 hover:text-blue-700 font-medium"
            >
              <Plus size={12} /> Add Field
            </button>
          </div>
          
          <div className="space-y-3">
            {data.personalInfo.customFields?.map((field, index) => (
              <div key={index} className="flex gap-2 items-start bg-gray-50 p-2 rounded border border-gray-100 group">
                <div className="flex-1 space-y-2">
                  <div className="flex gap-2">
                    <div className="w-1/3">
                      <div className="relative">
                        <select
                          value={field.icon}
                          onChange={(e) => updateCustomField(index, 'icon', e.target.value)}
                          className="w-full p-1.5 pl-2 border rounded text-xs bg-white appearance-none cursor-pointer"
                        >
                          <option value="globe">Globe</option>
                          <option value="github">GitHub</option>
                          <option value="linkedin">LinkedIn</option>
                          <option value="twitter">Twitter</option>
                          <option value="phone">Phone</option>
                          <option value="mail">Mail</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                          <ChevronDown size={10} className="text-gray-400" />
                        </div>
                      </div>
                    </div>
                    <div className="w-2/3">
                      <input 
                        type="text" 
                        value={field.value}
                        onChange={(e) => updateCustomField(index, 'value', e.target.value)}
                        className="w-full p-1.5 border rounded text-xs"
                        placeholder="Value (e.g. @username)"
                      />
                    </div>
                  </div>
                  <div>
                    <input 
                      type="text" 
                      value={field.link || ''}
                      onChange={(e) => updateCustomField(index, 'link', e.target.value)}
                      className="w-full p-1.5 border rounded text-xs text-gray-500"
                      placeholder="Link URL (optional)"
                    />
                  </div>
                </div>
                <button 
                  onClick={() => removeCustomField(index)}
                  className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                  title="Remove field"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
            
            {(!data.personalInfo.customFields || data.personalInfo.customFields.length === 0) && (
              <div className="text-center py-3 text-xs text-gray-400 bg-gray-50 rounded border border-dashed border-gray-200">
                No custom fields added yet
              </div>
            )}
          </div>
        </div>
      </EditorSection>

      {/* Summary */}
      <EditorSection 
        title="Profile Summary" 
        isOpen={activeSection === 'summary'} 
        onToggle={() => toggleSection('summary')}
      >
        {data.summary.map((item, index) => (
          <div key={index} className="flex gap-2">
            <textarea 
              value={item}
              onChange={(e) => updateArrayItem('summary', index, e.target.value)}
              className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none min-h-[60px]"
            />
            <button 
              onClick={() => removeArrayItem('summary', index)}
              className="text-red-500 hover:bg-red-50 p-2 rounded self-start"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
        <button 
          onClick={() => addArrayItem('summary')}
          className="flex items-center gap-2 text-sm text-blue-600 font-medium hover:text-blue-800"
        >
          <Plus size={16} /> Add Summary Point
        </button>
      </EditorSection>

      {/* Experience */}
      <EditorSection 
        title="Experience" 
        isOpen={activeSection === 'experience'} 
        onToggle={() => toggleSection('experience')}
      >
        {data.experience.map((exp, index) => (
          <EditorItem
            key={exp.id}
            title={exp.company || 'New Company'}
            subtitle={exp.role}
            onRemove={() => {
              const newExp = [...data.experience];
              newExp.splice(index, 1);
              onChange({ ...data, experience: newExp });
            }}
          >
            <div className="grid grid-cols-2 gap-3 mb-3">
              <input 
                placeholder="Company"
                value={exp.company}
                onChange={(e) => {
                  const newExp = [...data.experience];
                  newExp[index].company = e.target.value;
                  onChange({ ...data, experience: newExp });
                }}
                className="p-2 border rounded text-sm"
              />
              <input 
                placeholder="Role"
                value={exp.role}
                onChange={(e) => {
                  const newExp = [...data.experience];
                  newExp[index].role = e.target.value;
                  onChange({ ...data, experience: newExp });
                }}
                className="p-2 border rounded text-sm"
              />
              <input 
                placeholder="Start Date"
                value={exp.startDate}
                onChange={(e) => {
                  const newExp = [...data.experience];
                  newExp[index].startDate = e.target.value;
                  onChange({ ...data, experience: newExp });
                }}
                className="p-2 border rounded text-sm"
              />
              <input 
                placeholder="End Date"
                value={exp.endDate}
                onChange={(e) => {
                  const newExp = [...data.experience];
                  newExp[index].endDate = e.target.value;
                  onChange({ ...data, experience: newExp });
                }}
                className="p-2 border rounded text-sm"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-medium text-gray-500">Bullet Points</label>
              {exp.description.map((desc, dIndex) => (
                <div key={dIndex} className="flex gap-2">
                  <textarea 
                    value={desc}
                    onChange={(e) => {
                      const newExp = [...data.experience];
                      newExp[index].description[dIndex] = e.target.value;
                      onChange({ ...data, experience: newExp });
                    }}
                    className="w-full p-2 border rounded text-sm min-h-[60px]"
                  />
                  <button 
                    onClick={() => {
                      const newExp = [...data.experience];
                      newExp[index].description.splice(dIndex, 1);
                      onChange({ ...data, experience: newExp });
                    }}
                    className="text-red-400 hover:text-red-600"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              <button 
                onClick={() => {
                  const newExp = [...data.experience];
                  newExp[index].description.push('');
                  onChange({ ...data, experience: newExp });
                }}
                className="text-xs text-blue-600 flex items-center gap-1"
              >
                <Plus size={12} /> Add Bullet
              </button>
            </div>
          </EditorItem>
        ))}
        
        <button 
          onClick={() => {
            onChange({
              ...data,
              experience: [
                ...data.experience,
                {
                  id: Date.now().toString(),
                  company: "New Company",
                  role: "Role",
                  startDate: "Start",
                  endDate: "End",
                  description: ["Description"]
                }
              ]
            });
          }}
          className="w-full py-2 border-2 border-dashed border-gray-300 rounded text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-colors flex justify-center items-center gap-2"
        >
          <Plus size={16} /> Add Experience
        </button>
      </EditorSection>

       {/* Projects */}
       <EditorSection 
        title="Projects" 
        isOpen={activeSection === 'projects'} 
        onToggle={() => toggleSection('projects')}
      >
        {data.projects.map((proj, index) => (
          <EditorItem
            key={proj.id}
            title={proj.title || 'New Project'}
            subtitle={proj.technologies}
            onRemove={() => {
              const newProj = [...data.projects];
              newProj.splice(index, 1);
              onChange({ ...data, projects: newProj });
            }}
          >
            <div className="grid grid-cols-1 gap-3 mb-3">
              <input 
                placeholder="Project Title"
                value={proj.title}
                onChange={(e) => {
                  const newProj = [...data.projects];
                  newProj[index].title = e.target.value;
                  onChange({ ...data, projects: newProj });
                }}
                className="p-2 border rounded text-sm font-medium"
              />
              <input 
                placeholder="Technologies (e.g. SQL, Power BI)"
                value={proj.technologies}
                onChange={(e) => {
                  const newProj = [...data.projects];
                  newProj[index].technologies = e.target.value;
                  onChange({ ...data, projects: newProj });
                }}
                className="p-2 border rounded text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input 
                  placeholder="Start Date"
                  value={proj.startDate}
                  onChange={(e) => {
                    const newProj = [...data.projects];
                    newProj[index].startDate = e.target.value;
                    onChange({ ...data, projects: newProj });
                  }}
                  className="p-2 border rounded text-sm"
                />
                <input 
                  placeholder="End Date (Optional)"
                  value={proj.endDate}
                  onChange={(e) => {
                    const newProj = [...data.projects];
                    newProj[index].endDate = e.target.value;
                    onChange({ ...data, projects: newProj });
                  }}
                  className="p-2 border rounded text-sm"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-medium text-gray-500">Bullet Points</label>
              {proj.description.map((desc, dIndex) => (
                <div key={dIndex} className="flex gap-2">
                  <textarea 
                    value={desc}
                    onChange={(e) => {
                      const newProj = [...data.projects];
                      newProj[index].description[dIndex] = e.target.value;
                      onChange({ ...data, projects: newProj });
                    }}
                    className="w-full p-2 border rounded text-sm min-h-[60px]"
                  />
                  <button 
                    onClick={() => {
                      const newProj = [...data.projects];
                      newProj[index].description.splice(dIndex, 1);
                      onChange({ ...data, projects: newProj });
                    }}
                    className="text-red-400 hover:text-red-600"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              <button 
                onClick={() => {
                  const newProj = [...data.projects];
                  newProj[index].description.push('');
                  onChange({ ...data, projects: newProj });
                }}
                className="text-xs text-blue-600 flex items-center gap-1"
              >
                <Plus size={12} /> Add Bullet
              </button>
            </div>
          </EditorItem>
        ))}
        
        <button 
          onClick={() => {
            onChange({
              ...data,
              projects: [
                ...data.projects,
                {
                  id: Date.now().toString(),
                  title: "New Project",
                  technologies: "Tools used",
                  startDate: "Date",
                  endDate: "",
                  description: ["Description"]
                }
              ]
            });
          }}
          className="w-full py-2 border-2 border-dashed border-gray-300 rounded text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-colors flex justify-center items-center gap-2"
        >
          <Plus size={16} /> Add Project
        </button>
      </EditorSection>

      {/* Skills */}
      <EditorSection 
        title="Technical Skills" 
        isOpen={activeSection === 'skills'} 
        onToggle={() => toggleSection('skills')}
      >
        {data.skills.map((skill, index) => (
          <EditorItem
            key={index}
            title={skill.category || 'New Category'}
            subtitle={skill.items}
            onRemove={() => {
              const newSkills = [...data.skills];
              newSkills.splice(index, 1);
              onChange({ ...data, skills: newSkills });
            }}
          >
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Category</label>
                <input 
                  placeholder="Category (e.g. Languages)"
                  value={skill.category}
                  onChange={(e) => {
                    const newSkills = [...data.skills];
                    newSkills[index].category = e.target.value;
                    onChange({ ...data, skills: newSkills });
                  }}
                  className="w-full p-2 border rounded text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Skills (comma separated)</label>
                <textarea 
                  placeholder="Java, Python, C++"
                  value={skill.items}
                  onChange={(e) => {
                    const newSkills = [...data.skills];
                    newSkills[index].items = e.target.value;
                    onChange({ ...data, skills: newSkills });
                  }}
                  className="w-full p-2 border rounded text-sm min-h-[60px]"
                />
              </div>
            </div>
          </EditorItem>
        ))}
        
        <button 
          onClick={() => {
            onChange({
              ...data,
              skills: [
                ...data.skills,
                {
                  id: Date.now().toString(),
                  category: "New Category",
                  items: "Skill 1, Skill 2"
                }
              ]
            });
          }}
          className="w-full py-2 border-2 border-dashed border-gray-300 rounded text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-colors flex justify-center items-center gap-2"
        >
          <Plus size={16} /> Add Skill Category
        </button>
      </EditorSection>

       {/* Coursework */}
      <EditorSection 
        title="Coursework" 
        isOpen={activeSection === 'coursework'} 
        onToggle={() => toggleSection('coursework')}
      >
        {data.coursework.map((item, index) => (
          <div key={index} className="flex gap-2">
            <textarea 
              value={item}
              onChange={(e) => updateArrayItem('coursework', index, e.target.value)}
              className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none min-h-[40px]"
              placeholder="Course Name"
            />
            <button 
              onClick={() => removeArrayItem('coursework', index)}
              className="text-red-500 hover:bg-red-50 p-2 rounded self-start"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
        
        <button 
          onClick={() => addArrayItem('coursework')}
          className="flex items-center gap-2 text-sm text-blue-600 font-medium hover:text-blue-800"
        >
          <Plus size={16} /> Add Course
        </button>
      </EditorSection>

      {/* Education */}
      <EditorSection 
        title="Education" 
        isOpen={activeSection === 'education'} 
        onToggle={() => toggleSection('education')}
      >
        {data.education.map((edu, index) => (
          <EditorItem
            key={edu.id}
            title={edu.institution || 'New Institution'}
            subtitle={edu.degree}
            onRemove={() => {
              const newEdu = [...data.education];
              newEdu.splice(index, 1);
              onChange({ ...data, education: newEdu });
            }}
          >
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Institution</label>
                <input 
                  placeholder="Institution"
                  value={edu.institution}
                  onChange={(e) => {
                    const newEdu = [...data.education];
                    newEdu[index].institution = e.target.value;
                    onChange({ ...data, education: newEdu });
                  }}
                  className="w-full p-2 border rounded text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Degree</label>
                <input 
                  placeholder="Degree"
                  value={edu.degree}
                  onChange={(e) => {
                    const newEdu = [...data.education];
                    newEdu[index].degree = e.target.value;
                    onChange({ ...data, education: newEdu });
                  }}
                  className="w-full p-2 border rounded text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Start Date</label>
                  <input 
                    placeholder="Start Date"
                    value={edu.startDate}
                    onChange={(e) => {
                      const newEdu = [...data.education];
                      newEdu[index].startDate = e.target.value;
                      onChange({ ...data, education: newEdu });
                    }}
                    className="w-full p-2 border rounded text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">End Date</label>
                  <input 
                    placeholder="End Date"
                    value={edu.endDate}
                    onChange={(e) => {
                      const newEdu = [...data.education];
                      newEdu[index].endDate = e.target.value;
                      onChange({ ...data, education: newEdu });
                    }}
                    className="w-full p-2 border rounded text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Location</label>
                <input 
                  placeholder="Location"
                  value={edu.location}
                  onChange={(e) => {
                    const newEdu = [...data.education];
                    newEdu[index].location = e.target.value;
                    onChange({ ...data, education: newEdu });
                  }}
                  className="w-full p-2 border rounded text-sm"
                />
              </div>
            </div>
          </EditorItem>
        ))}
        
        <button 
          onClick={() => {
            onChange({
              ...data,
              education: [
                ...data.education,
                {
                  id: Date.now().toString(),
                  institution: "University Name",
                  degree: "Degree",
                  startDate: "Start",
                  endDate: "End",
                  location: "Location"
                }
              ]
            });
          }}
          className="w-full py-2 border-2 border-dashed border-gray-300 rounded text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-colors flex justify-center items-center gap-2"
        >
          <Plus size={16} /> Add Education
        </button>
      </EditorSection>

      {/* Certifications */}
      <EditorSection 
        title="Extracurricular / Certifications" 
        isOpen={activeSection === 'certifications'} 
        onToggle={() => toggleSection('certifications')}
      >
        {data.certifications.map((item, index) => (
          <div key={index} className="flex gap-2">
            <textarea 
              value={item}
              onChange={(e) => updateArrayItem('certifications', index, e.target.value)}
              className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none min-h-[40px]"
            />
            <button 
              onClick={() => removeArrayItem('certifications', index)}
              className="text-red-500 hover:bg-red-50 p-2 rounded self-start"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
        <button 
          onClick={() => addArrayItem('certifications')}
          className="flex items-center gap-2 text-sm text-blue-600 font-medium hover:text-blue-800"
        >
          <Plus size={16} /> Add Certification
        </button>
      </EditorSection>

    </div>
  );
};
