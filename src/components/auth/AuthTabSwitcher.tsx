/**
 * AuthTabSwitcher Component
 * Usage:
 *   <AuthTabSwitcher active="login" onChange={setMode} />
 */

import React from 'react';

export type AuthMode = 'login' | 'register';

interface AuthTabSwitcherProps {
  active: AuthMode;
  onChange: (mode: AuthMode) => void;
}

const AuthTabSwitcher: React.FC<AuthTabSwitcherProps> = ({ active, onChange }) => {
  return (
    <div className="flex bg-gray-100 border border-gray-200 rounded-lg p-1 gap-0.5">
      {(['login', 'register'] as AuthMode[]).map((mode) => (
        <button
          key={mode}
          type="button"
          onClick={() => onChange(mode)}
          className={[
            'flex-1 py-2 text-sm rounded-md transition-all duration-150 capitalize',
            active === mode
              ? 'bg-white border border-gray-200 text-gray-800 font-semibold shadow-sm'
              : 'text-gray-400 font-medium hover:text-gray-600',
          ].join(' ')}
        >
          {mode === 'login' ? 'Login' : 'Register'}
        </button>
      ))}
    </div>
  );
};

export default AuthTabSwitcher;