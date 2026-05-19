/**
 * Checkbox Component
 * Usage:
 *   <Checkbox label="Ingat saya" checked={val} onChange={setVal} />
 */

import React from 'react';

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, id, className = '', ...rest }) => {
  const checkboxId = id || `checkbox-${Math.random().toString(36).slice(2, 7)}`;

  return (
    <label htmlFor={checkboxId} className="inline-flex items-center gap-2 cursor-pointer select-none group">
      <input type="checkbox" id={checkboxId} className="peer absolute opacity-0 w-0 h-0" {...rest} />
      <span className="w-4 h-4 flex-shrink-0 flex items-center justify-center border-[1.5px] border-gray-200 rounded bg-white transition-all duration-150 peer-checked:bg-green-600 peer-checked:border-green-600 group-hover:border-green-500 peer-focus-visible:ring-2 peer-focus-visible:ring-green-500/25">
        <svg className="opacity-0 peer-checked:opacity-100 transition-opacity" width="10" height="8" viewBox="0 0 10 8" fill="none">
          <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </span>
      {label && <span className="text-sm text-gray-500">{label}</span>}
    </label>
  );
};

export default Checkbox;