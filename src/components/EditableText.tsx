import React, { useEffect, useRef, useState } from 'react';

interface EditableTextProps {
  value: string;
  onChange: (nextValue: string) => void;
  isEditMode: boolean;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  className?: string;
  multiline?: boolean;
  placeholder?: string;
}

export const EditableText: React.FC<EditableTextProps> = ({
  value,
  onChange,
  isEditMode,
  as: Component = 'span',
  className = '',
  multiline = true,
  placeholder = 'Haz clic para editar...',
}) => {
  const elRef = useRef<HTMLElement | null>(null);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    const el = elRef.current;
    if (el && !isFocused && el.innerText !== value) {
      el.innerText = value;
    }
  }, [value, isFocused, isEditMode]);

  if (!isEditMode) {
    return <Component className={className}>{value}</Component>;
  }

  const handleBlur = () => {
    setIsFocused(false);
    const el = elRef.current;
    if (!el) return;
    const cleaned = el.innerText.replace(/\u00a0/g, ' ').trim();
    if (cleaned !== value) {
      onChange(cleaned || value);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (!multiline && e.key === 'Enter') {
      e.preventDefault();
      elRef.current?.blur();
    }
  };

  return (
    <Component
      ref={elRef as React.RefObject<never>}
      contentEditable
      suppressContentEditableWarning
      role="textbox"
      aria-multiline={multiline}
      data-placeholder={placeholder}
      onFocus={() => setIsFocused(true)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      className={`${className} cursor-text rounded-sm outline-1 outline-dashed outline-blue-400/80 bg-accent-soft/60 px-1 -mx-1 transition-colors focus:outline-2 focus:outline-solid focus:outline-cobalt focus:bg-elevated focus:text-ink`}
    >
      {value}
    </Component>
  );
};
