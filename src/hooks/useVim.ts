import { useState, useCallback } from 'react';

export type VimMode = 'NORMAL' | 'INSERT';

export interface CursorPosition {
  row: number;
  col: number;
}

export function useVim(initialText: string = '') {
  const [mode, setMode] = useState<VimMode>('NORMAL');
  const [lines, setLines] = useState<string[]>(initialText.split('\n'));
  const [cursor, setCursor] = useState<CursorPosition>({ row: 0, col: 0 });
  const [pendingAction, setPendingAction] = useState<string | null>(null);

  const clampCursor = (newRow: number, newCol: number, currentLines: string[], currentMode: VimMode) => {
    const clampedRow = Math.max(0, Math.min(newRow, currentLines.length - 1));
    const lineLen = currentLines[clampedRow].length;
    // In normal mode, cursor can't go past the last character unless the line is empty
    const maxCol = currentMode === 'NORMAL' && lineLen > 0 ? lineLen - 1 : lineLen;
    const clampedCol = Math.max(0, Math.min(newCol, maxCol));
    return { row: clampedRow, col: clampedCol };
  };

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    e.preventDefault(); // Prevent default browser scrolling and shortcuts

    let newLines = [...lines];
    let newCursor = { ...cursor };
    let newMode = mode;
    let newPending = pendingAction;

    if (mode === 'NORMAL') {
      if (pendingAction === 'd') {
        if (e.key === 'd') {
          newLines.splice(newCursor.row, 1);
          if (newLines.length === 0) newLines.push('');
          if (newCursor.row >= newLines.length) newCursor.row = Math.max(0, newLines.length - 1);
          newCursor.col = 0;
        } else if (e.key === 'w') {
          const line = newLines[newCursor.row];
          const remaining = line.slice(newCursor.col);
          const nextSpace = remaining.indexOf(' ');
          if (nextSpace !== -1) {
            let i = nextSpace;
            while (remaining[i] === ' ' && i < remaining.length) i++;
            newLines[newCursor.row] = line.slice(0, newCursor.col) + remaining.slice(i);
          } else {
            newLines[newCursor.row] = line.slice(0, newCursor.col);
          }
        }
        newPending = null;
      } else if (pendingAction === 'c') {
        if (e.key === 'w') {
          const line = newLines[newCursor.row];
          const remaining = line.slice(newCursor.col);
          const nextSpace = remaining.indexOf(' ');
          if (nextSpace !== -1) {
            newLines[newCursor.row] = line.slice(0, newCursor.col) + remaining.slice(nextSpace);
          } else {
            newLines[newCursor.row] = line.slice(0, newCursor.col);
          }
          newMode = 'INSERT';
        } else if (e.key === 'c') {
          newLines[newCursor.row] = '';
          newCursor.col = 0;
          newMode = 'INSERT';
        }
        newPending = null;
      } else {
        switch (e.key) {
          case 'd':
          case 'c':
            newPending = e.key;
            break;
          case 'A':
            newMode = 'INSERT';
            newCursor.col = newLines[newCursor.row].length;
            break;
          case 'I':
            newMode = 'INSERT';
            newCursor.col = 0; // simplified, ideally first non-blank
            break;
          case 'C':
            newLines[newCursor.row] = newLines[newCursor.row].slice(0, newCursor.col);
            newMode = 'INSERT';
            break;
          case 'D':
            newLines[newCursor.row] = newLines[newCursor.row].slice(0, newCursor.col);
            break;
          case 'h':
            newCursor.col -= 1;
            break;
          case 'l':
            newCursor.col += 1;
            break;
          case 'j':
            newCursor.row += 1;
            break;
          case 'k':
            newCursor.row -= 1;
            break;
          case '0':
            newCursor.col = 0;
            break;
          case '$':
            newCursor.col = Math.max(0, newLines[newCursor.row].length - 1);
            break;
          case 'i':
            newMode = 'INSERT';
            break;
          case 'a':
            newMode = 'INSERT';
            newCursor.col += 1;
            break;
          case 'o':
            newMode = 'INSERT';
            newLines.splice(newCursor.row + 1, 0, '');
            newCursor.row += 1;
            newCursor.col = 0;
            break;
          case 'O':
            newMode = 'INSERT';
            newLines.splice(newCursor.row, 0, '');
            newCursor.col = 0;
            break;
          case 'x':
            if (newLines[newCursor.row].length > 0) {
              const line = newLines[newCursor.row];
              newLines[newCursor.row] = line.slice(0, newCursor.col) + line.slice(newCursor.col + 1);
              if (newCursor.col >= newLines[newCursor.row].length && newCursor.col > 0) {
                newCursor.col -= 1;
              }
            }
            break;
          case 'w': {
            const line = newLines[newCursor.row];
            const remaining = line.slice(newCursor.col + 1);
            const nextSpace = remaining.indexOf(' ');
            if (nextSpace !== -1) {
              let i = nextSpace;
              while (remaining[i] === ' ' && i < remaining.length) i++;
              newCursor.col += i + 1;
            } else if (newCursor.row < newLines.length - 1) {
              newCursor.row += 1;
              newCursor.col = 0;
            }
            break;
          }
          case 'b': {
            const line = newLines[newCursor.row];
            const before = line.slice(0, newCursor.col);
            const lastSpace = before.trimEnd().lastIndexOf(' ');
            if (lastSpace !== -1) {
              newCursor.col = lastSpace + 1;
            } else if (newCursor.col > 0) {
              newCursor.col = 0;
            } else if (newCursor.row > 0) {
              newCursor.row -= 1;
              newCursor.col = Math.max(0, newLines[newCursor.row].length - 1);
            }
            break;
          }
        }
      }
    } else if (mode === 'INSERT') {
      if (e.key === 'Escape') {
        newMode = 'NORMAL';
        newCursor.col = Math.max(0, newCursor.col - 1);
      } else if (e.key === 'Backspace') {
        if (newCursor.col > 0) {
          const line = newLines[newCursor.row];
          newLines[newCursor.row] = line.slice(0, newCursor.col - 1) + line.slice(newCursor.col);
          newCursor.col -= 1;
        } else if (newCursor.row > 0) {
          const prevLineLength = newLines[newCursor.row - 1].length;
          newLines[newCursor.row - 1] += newLines[newCursor.row];
          newLines.splice(newCursor.row, 1);
          newCursor.row -= 1;
          newCursor.col = prevLineLength;
        }
      } else if (e.key === 'Enter') {
        const line = newLines[newCursor.row];
        const before = line.slice(0, newCursor.col);
        const after = line.slice(newCursor.col);
        newLines[newCursor.row] = before;
        newLines.splice(newCursor.row + 1, 0, after);
        newCursor.row += 1;
        newCursor.col = 0;
      } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const line = newLines[newCursor.row];
        newLines[newCursor.row] = line.slice(0, newCursor.col) + e.key + line.slice(newCursor.col);
        newCursor.col += 1;
      } else if (e.key === 'Tab') {
        const line = newLines[newCursor.row];
        newLines[newCursor.row] = line.slice(0, newCursor.col) + '    ' + line.slice(newCursor.col);
        newCursor.col += 4;
      } else if (e.key === 'ArrowLeft') {
        newCursor.col -= 1;
      } else if (e.key === 'ArrowRight') {
        newCursor.col += 1;
      } else if (e.key === 'ArrowUp') {
        newCursor.row -= 1;
      } else if (e.key === 'ArrowDown') {
        newCursor.row += 1;
      }
    }

    const clamped = clampCursor(newCursor.row, newCursor.col, newLines, newMode);

    setLines(newLines);
    setMode(newMode);
    setCursor(clamped);
    setPendingAction(newPending);

  }, [cursor, mode, lines, pendingAction]);

  return {
    mode,
    lines,
    cursor,
    handleKeyDown,
    setLines,
    setCursor,
    setMode
  };
}
