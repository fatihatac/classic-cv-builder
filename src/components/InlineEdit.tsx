import React, { useState, useEffect, useRef } from 'react';

interface InlineEditProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  style?: React.CSSProperties;
  multiline?: boolean;
  tagName?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  placeholder?: string;
}

export const InlineEdit: React.FC<InlineEditProps> = ({
  value,
  onChange,
  className = '',
  style = {},
  multiline = false,
  tagName = 'span',
  placeholder = 'Click to edit'
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    setTempValue(value);
  }, [value]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleBlur = () => {
    setIsEditing(false);
    if (tempValue.trim() !== value) {
      onChange(tempValue);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !multiline) {
      handleBlur();
    }
    if (e.key === 'Escape') {
      setTempValue(value);
      setIsEditing(false);
    }
  };

  if (isEditing) {
    const commonProps = {
      ref: inputRef as any,
      value: tempValue,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setTempValue(e.target.value),
      onBlur: handleBlur,
      onKeyDown: handleKeyDown,
      className: `bg-white/50 outline-none border-b border-blue-500 w-full ${className}`,
      style: { ...style, inherit: 'font' }
    };

    if (multiline) {
      return (
        <textarea
          {...commonProps}
          rows={Math.max(1, tempValue.split('\n').length)}
        />
      );
    }

    return <input {...commonProps} />;
  }

  const Tag = tagName as any;

  return (
    <Tag
      onClick={() => setIsEditing(true)}
      className={`cursor-text hover:bg-blue-50/50 rounded px-0.5 -mx-0.5 transition-colors ${className}`}
      style={style}
      title="Click to edit"
    >
      {value || <span className="text-gray-400 italic">{placeholder}</span>}
    </Tag>
  );
};
