/**
 * Divider Component
 * Usage:
 *   <Divider />
 *   <Divider label="DEMO LOGIN" />
 */

import React from 'react';

interface DividerProps {
  label?: string;
  className?: string;
}

const Divider: React.FC<DividerProps> = ({ label, className = '' }) => {
  if (!label) {
    return <hr className={`border-gray-200 ${className}`} />;
  }
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="flex-1 h-px bg-gray-200" />
      <span className="text-[11px] font-semibold text-gray-400 tracking-widest whitespace-nowrap">
        {label}
      </span>
      <span className="flex-1 h-px bg-gray-200" />
    </div>
  );
};

export default Divider;