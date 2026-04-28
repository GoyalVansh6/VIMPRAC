'use client';

import React, { useRef, useEffect } from 'react';
import { useVim } from '@/hooks/useVim';
import { StatusBar } from './StatusBar';

const DEFAULT_TEXT = `Welcome to Vim Practice!
Use h, j, k, l to move around.
Press 'i' to enter INSERT mode and type freely.
Press 'Escape' to return to NORMAL mode.
Press 'o' to open a new line below.
Press 'x' to delete the character under the cursor.
Practice makes perfect.
`;

interface VimEditorProps {
  initialText?: string;
  targetText?: string;
  onComplete?: () => void;
}

export function VimEditor({ initialText = DEFAULT_TEXT, targetText, onComplete }: VimEditorProps = {}) {
  const { mode, lines, cursor, handleKeyDown } = useVim(initialText);
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.focus();
    }
  }, [initialText]);

  useEffect(() => {
    if (targetText && lines.join('\n') === targetText && onComplete) {
      onComplete();
    }
  }, [lines, targetText, onComplete]);

  const handleClick = () => {
    if (editorRef.current) {
      editorRef.current.focus();
    }
  };

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto overflow-hidden rounded-xl shadow-2xl bg-[#1e1e1e] ring-1 ring-white/10">
      <div className="flex items-center px-4 py-3 bg-[#252526] border-b border-white/5">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
        </div>
        <div className="mx-auto text-xs font-medium text-gray-400 font-mono">
          vim-practice.txt
        </div>
      </div>

      <div
        ref={editorRef}
        tabIndex={0}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className="flex-1 p-6 overflow-auto outline-none font-mono text-[15px] leading-relaxed text-gray-300 min-h-[500px]"
      >
        {lines.map((line, rowIdx) => {
          const isCursorRow = rowIdx === cursor.row;

          if (!isCursorRow) {
            return (
              <div key={rowIdx} className="flex">
                <span className="w-8 text-right pr-4 text-gray-600 select-none">{rowIdx + 1}</span>
                <span className="whitespace-pre">{line || ' '}</span>
              </div>
            );
          }

          return (
            <div key={rowIdx} className="flex bg-white/[0.03]">
              <span className="w-8 text-right pr-4 text-gray-500 select-none">{rowIdx + 1}</span>
              <div className="whitespace-pre relative">
                {line.split('').map((char, colIdx) => {
                  const isCursorCol = colIdx === cursor.col;
                  if (isCursorCol) {
                    return (
                      <span
                        key={colIdx}
                        className={`inline-block ${mode === 'NORMAL' ? 'bg-gray-400 text-gray-900' : 'bg-transparent border-l-2 border-gray-300 animate-pulse'}`}
                        style={{ minWidth: mode === 'NORMAL' ? '9px' : 'auto' }}
                      >
                        {char}
                      </span>
                    );
                  }
                  return <span key={colIdx}>{char}</span>;
                })}
                {/* Handle cursor at the end of the line */}
                {cursor.col >= line.length && (
                  <span
                    className={`inline-block ${mode === 'NORMAL' ? 'bg-gray-400 text-gray-900' : 'bg-transparent border-l-2 border-gray-300 animate-pulse'}`}
                    style={{ minWidth: mode === 'NORMAL' ? '9px' : 'auto' }}
                  >
                    {' '}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <StatusBar mode={mode} cursor={cursor} />
    </div>
  );
}
