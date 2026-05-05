import React from 'react';
import { VimMode, CursorPosition } from '@/hooks/useVim';

interface StatusBarProps {
  mode: VimMode;
  cursor: CursorPosition;
}

export function StatusBar({ mode, cursor }: StatusBarProps) {
  const isInsert = mode === 'INSERT';

  return (
    <div className="flex items-center justify-between px-4 py-1 text-sm font-mono bg-gray-200 dark:bg-[#2d2d30] border-t border-gray-300 dark:border-white/5 text-gray-800 dark:text-gray-300">
      <div className="flex items-center space-x-4">
        <div 
          className={`px-3 py-0.5 font-bold rounded-sm ${
            isInsert 
              ? 'bg-blue-500 text-white shadow-[0_0_10px_rgba(59,130,246,0.5)]' 
              : 'bg-green-500 text-gray-900 shadow-[0_0_10px_rgba(34,197,94,0.3)]'
          }`}
        >
          {mode}
        </div>
        <div className="text-gray-600 dark:text-gray-400">
          -- {isInsert ? 'INSERT' : 'NORMAL'} --
        </div>
      </div>
      
      <div className="flex items-center space-x-6 text-gray-600 dark:text-gray-400">
        <div className="flex items-center space-x-2">
          <span>utf-8</span>
        </div>
        <div className="flex items-center space-x-2">
          <span>{cursor.row + 1},{cursor.col + 1}</span>
          <span className="text-xs">Top</span>
        </div>
      </div>
    </div>
  );
}
