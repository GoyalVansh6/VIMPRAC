export type Keybinding = {
  slug: string;
  key: string;
  mode: string;
  category: string;
  description: string;
  details: string;
};

export const keybindings: Keybinding[] = [
  // Basic Movement
  { slug: 'normal-h', key: 'h', mode: 'NORMAL', category: 'Movement', description: 'Move cursor left.', details: 'Moves the cursor one character to the left. Equivalent to the Left Arrow key.' },
  { slug: 'normal-j', key: 'j', mode: 'NORMAL', category: 'Movement', description: 'Move cursor down.', details: 'Moves the cursor down one line. Equivalent to the Down Arrow key.' },
  { slug: 'normal-k', key: 'k', mode: 'NORMAL', category: 'Movement', description: 'Move cursor up.', details: 'Moves the cursor up one line. Equivalent to the Up Arrow key.' },
  { slug: 'normal-l', key: 'l', mode: 'NORMAL', category: 'Movement', description: 'Move cursor right.', details: 'Moves the cursor one character to the right. Equivalent to the Right Arrow key.' },
  
  // Word Movement
  { slug: 'normal-w', key: 'w', mode: 'NORMAL', category: 'Movement', description: 'Jump forwards to the start of a word.', details: 'Moves the cursor to the beginning of the next word.' },
  { slug: 'normal-W', key: 'W', mode: 'NORMAL', category: 'Movement', description: 'Jump forwards to the start of a WORD.', details: 'Moves the cursor to the beginning of the next whitespace-separated WORD.' },
  { slug: 'normal-e', key: 'e', mode: 'NORMAL', category: 'Movement', description: 'Jump forwards to the end of a word.', details: 'Moves the cursor to the end of the current or next word.' },
  { slug: 'normal-E', key: 'E', mode: 'NORMAL', category: 'Movement', description: 'Jump forwards to the end of a WORD.', details: 'Moves the cursor to the end of the current or next whitespace-separated WORD.' },
  { slug: 'normal-b', key: 'b', mode: 'NORMAL', category: 'Movement', description: 'Jump backwards to the start of a word.', details: 'Moves the cursor to the beginning of the current or previous word.' },
  { slug: 'normal-B', key: 'B', mode: 'NORMAL', category: 'Movement', description: 'Jump backwards to the start of a WORD.', details: 'Moves the cursor to the beginning of the current or previous whitespace-separated WORD.' },
  { slug: 'normal-ge', key: 'ge', mode: 'NORMAL', category: 'Movement', description: 'Jump backwards to the end of a word.', details: 'Moves the cursor to the end of the previous word.' },
  { slug: 'normal-gE', key: 'gE', mode: 'NORMAL', category: 'Movement', description: 'Jump backwards to the end of a WORD.', details: 'Moves the cursor to the end of the previous whitespace-separated WORD.' },

  // Line Movement
  { slug: 'normal-0', key: '0', mode: 'NORMAL', category: 'Movement', description: 'Move to the start of the line.', details: 'Moves the cursor to the very first character of the current line.' },
  { slug: 'normal-caret', key: '^', mode: 'NORMAL', category: 'Movement', description: 'Move to the first non-blank character of the line.', details: 'Moves the cursor to the first character of the line that is not a space or tab.' },
  { slug: 'normal-dollar', key: '$', mode: 'NORMAL', category: 'Movement', description: 'Move to the end of the line.', details: 'Moves the cursor to the very last character of the current line.' },
  { slug: 'normal-g_', key: 'g_', mode: 'NORMAL', category: 'Movement', description: 'Move to the last non-blank character of the line.', details: 'Moves the cursor to the last character of the line that is not a space or tab.' },

  // Screen/File Movement
  { slug: 'normal-gg', key: 'gg', mode: 'NORMAL', category: 'Movement', description: 'Go to the first line of the document.', details: 'Moves the cursor to the very beginning of the file.' },
  { slug: 'normal-G', key: 'G', mode: 'NORMAL', category: 'Movement', description: 'Go to the last line of the document.', details: 'Moves the cursor to the very end of the file. You can also prefix it with a number to go to a specific line (e.g., 50G).' },
  { slug: 'normal-H', key: 'H', mode: 'NORMAL', category: 'Movement', description: 'Move to top of screen.', details: 'Moves the cursor to the highest visible line on the screen.' },
  { slug: 'normal-M', key: 'M', mode: 'NORMAL', category: 'Movement', description: 'Move to middle of screen.', details: 'Moves the cursor to the middle visible line on the screen.' },
  { slug: 'normal-L', key: 'L', mode: 'NORMAL', category: 'Movement', description: 'Move to bottom of screen.', details: 'Moves the cursor to the lowest visible line on the screen.' },
  { slug: 'normal-ctrl-u', key: 'Ctrl+u', mode: 'NORMAL', category: 'Movement', description: 'Move screen up half a page.', details: 'Scrolls the window upwards by half a screen.' },
  { slug: 'normal-ctrl-d', key: 'Ctrl+d', mode: 'NORMAL', category: 'Movement', description: 'Move screen down half a page.', details: 'Scrolls the window downwards by half a screen.' },
  { slug: 'normal-ctrl-b', key: 'Ctrl+b', mode: 'NORMAL', category: 'Movement', description: 'Move screen up one page.', details: 'Scrolls the window upwards by a full screen.' },
  { slug: 'normal-ctrl-f', key: 'Ctrl+f', mode: 'NORMAL', category: 'Movement', description: 'Move screen down one page.', details: 'Scrolls the window downwards by a full screen.' },

  // Insertion
  { slug: 'normal-i', key: 'i', mode: 'NORMAL', category: 'Insertion', description: 'Enter Insert mode before the cursor.', details: 'Changes to Insert mode, allowing you to type text directly where the cursor is currently positioned.' },
  { slug: 'normal-I', key: 'I', mode: 'NORMAL', category: 'Insertion', description: 'Enter Insert mode at the beginning of the line.', details: 'Changes to Insert mode and moves the cursor to the first non-blank character of the current line.' },
  { slug: 'normal-a', key: 'a', mode: 'NORMAL', category: 'Insertion', description: 'Enter Insert mode after the cursor.', details: 'Changes to Insert mode and moves the cursor one character to the right, appending text after the current character.' },
  { slug: 'normal-A', key: 'A', mode: 'NORMAL', category: 'Insertion', description: 'Enter Insert mode at the end of the line.', details: 'Changes to Insert mode and moves the cursor to the very end of the current line.' },
  { slug: 'normal-o', key: 'o', mode: 'NORMAL', category: 'Insertion', description: 'Open a new line below and enter Insert mode.', details: 'Creates a new empty line immediately below the current line and switches to Insert mode.' },
  { slug: 'normal-O', key: 'O', mode: 'NORMAL', category: 'Insertion', description: 'Open a new line above and enter Insert mode.', details: 'Creates a new empty line immediately above the current line and switches to Insert mode.' },

  // Editing & Deletion
  { slug: 'normal-x', key: 'x', mode: 'NORMAL', category: 'Editing', description: 'Delete the character under the cursor.', details: 'Removes the character currently highlighted by the cursor.' },
  { slug: 'normal-X', key: 'X', mode: 'NORMAL', category: 'Editing', description: 'Delete the character before the cursor.', details: 'Removes the character immediately to the left of the cursor.' },
  { slug: 'normal-r', key: 'r', mode: 'NORMAL', category: 'Editing', description: 'Replace a single character.', details: 'Pressing r followed by another character will replace the character under the cursor with the new one, remaining in Normal mode.' },
  { slug: 'normal-R', key: 'R', mode: 'NORMAL', category: 'Editing', description: 'Enter Replace mode.', details: 'Switches to Replace mode where every typed character overwrites the existing character until you press Escape.' },
  { slug: 'normal-s', key: 's', mode: 'NORMAL', category: 'Editing', description: 'Substitute a single character.', details: 'Deletes the character under the cursor and switches to Insert mode.' },
  { slug: 'normal-S', key: 'S', mode: 'NORMAL', category: 'Editing', description: 'Substitute the entire line.', details: 'Clears the current line and switches to Insert mode.' },
  { slug: 'normal-cc', key: 'cc', mode: 'NORMAL', category: 'Editing', description: 'Change (replace) the entire line.', details: 'Deletes the contents of the current line and enters Insert mode.' },
  { slug: 'normal-cw', key: 'cw', mode: 'NORMAL', category: 'Editing', description: 'Change from cursor to end of word.', details: 'Deletes text from the cursor to the end of the current word, then enters Insert mode.' },
  { slug: 'normal-c-dollar', key: 'c$', mode: 'NORMAL', category: 'Editing', description: 'Change to the end of the line.', details: 'Deletes text from the cursor to the end of the line, then enters Insert mode.' },
  { slug: 'normal-dd', key: 'dd', mode: 'NORMAL', category: 'Editing', description: 'Delete the entire line.', details: 'Removes the current line completely and places it in the copy buffer (register).' },
  { slug: 'normal-dw', key: 'dw', mode: 'NORMAL', category: 'Editing', description: 'Delete from cursor to end of word.', details: 'Removes text from the cursor position up to the end of the current word.' },
  { slug: 'normal-d-dollar', key: 'd$', mode: 'NORMAL', category: 'Editing', description: 'Delete to the end of the line.', details: 'Removes all characters from the cursor position to the end of the line.' },

  // Copying and Pasting (Yanking)
  { slug: 'normal-yy', key: 'yy', mode: 'NORMAL', category: 'Copy/Paste', description: 'Yank (copy) the entire line.', details: 'Copies the entire current line into the default register.' },
  { slug: 'normal-yw', key: 'yw', mode: 'NORMAL', category: 'Copy/Paste', description: 'Yank to the end of the word.', details: 'Copies text from the cursor to the end of the current word.' },
  { slug: 'normal-y-dollar', key: 'y$', mode: 'NORMAL', category: 'Copy/Paste', description: 'Yank to the end of the line.', details: 'Copies text from the cursor to the end of the line.' },
  { slug: 'normal-p', key: 'p', mode: 'NORMAL', category: 'Copy/Paste', description: 'Paste after the cursor.', details: 'Pastes the contents of the default register immediately after the cursor or below the current line (if a full line was copied).' },
  { slug: 'normal-P', key: 'P', mode: 'NORMAL', category: 'Copy/Paste', description: 'Paste before the cursor.', details: 'Pastes the contents of the default register immediately before the cursor or above the current line.' },

  // Undo and Redo
  { slug: 'normal-u', key: 'u', mode: 'NORMAL', category: 'Undo/Redo', description: 'Undo the last action.', details: 'Reverts the buffer to the state before your most recent change.' },
  { slug: 'normal-ctrl-r', key: 'Ctrl+r', mode: 'NORMAL', category: 'Undo/Redo', description: 'Redo the last undone action.', details: 'Reapplies an action that was just undone via u.' },

  // Searching
  { slug: 'normal-slash', key: '/', mode: 'NORMAL', category: 'Search', description: 'Search forwards.', details: 'Opens a prompt to search forward in the file for a specific pattern or text.' },
  { slug: 'normal-question', key: '?', mode: 'NORMAL', category: 'Search', description: 'Search backwards.', details: 'Opens a prompt to search backward in the file for a specific pattern or text.' },
  { slug: 'normal-n', key: 'n', mode: 'NORMAL', category: 'Search', description: 'Next search result.', details: 'Jumps to the next occurrence of the text you just searched for.' },
  { slug: 'normal-N', key: 'N', mode: 'NORMAL', category: 'Search', description: 'Previous search result.', details: 'Jumps to the previous occurrence of the text you just searched for.' },
  { slug: 'normal-asterisk', key: '*', mode: 'NORMAL', category: 'Search', description: 'Search forwards for word under cursor.', details: 'Instantly searches for the exact word currently under the cursor, moving to its next occurrence.' },
  { slug: 'normal-hash', key: '#', mode: 'NORMAL', category: 'Search', description: 'Search backwards for word under cursor.', details: 'Instantly searches for the exact word currently under the cursor, moving to its previous occurrence.' },

  // Visual Mode
  { slug: 'normal-v', key: 'v', mode: 'NORMAL', category: 'Visual Mode', description: 'Start character-wise Visual mode.', details: 'Enters Visual mode where you can use movement keys to highlight text character by character.' },
  { slug: 'normal-V', key: 'V', mode: 'NORMAL', category: 'Visual Mode', description: 'Start line-wise Visual mode.', details: 'Enters Visual mode where moving highlights entire lines at a time.' },
  { slug: 'normal-ctrl-v', key: 'Ctrl+v', mode: 'NORMAL', category: 'Visual Mode', description: 'Start block-wise Visual mode.', details: 'Enters Visual block mode, allowing you to highlight a rectangular block of text across multiple lines.' },

  // Macros
  { slug: 'normal-q', key: 'q', mode: 'NORMAL', category: 'Macros', description: 'Start recording a macro.', details: 'Press q followed by a letter (e.g., qa) to start recording your keystrokes into that register. Press q again to stop.' },
  { slug: 'normal-at', key: '@', mode: 'NORMAL', category: 'Macros', description: 'Play a recorded macro.', details: 'Press @ followed by a register letter (e.g., @a) to replay the keystrokes stored in that register.' },

  // Formatting & Indentation
  { slug: 'normal-greater-than', key: '>>', mode: 'NORMAL', category: 'Formatting', description: 'Indent line to the right.', details: 'Shifts the current line to the right by one indentation level.' },
  { slug: 'normal-less-than', key: '<<', mode: 'NORMAL', category: 'Formatting', description: 'De-indent line to the left.', details: 'Shifts the current line to the left by one indentation level.' },
  { slug: 'normal-equal', key: '==', mode: 'NORMAL', category: 'Formatting', description: 'Auto-indent line.', details: 'Automatically formats the indentation of the current line based on filetype rules.' },
  { slug: 'normal-J', key: 'J', mode: 'NORMAL', category: 'Formatting', description: 'Join lines.', details: 'Joins the line below the cursor to the end of the current line, adding a space in between.' },
  
  // Exiting and Saving (Command Mode)
  { slug: 'command-w', key: ':w', mode: 'COMMAND', category: 'File Operations', description: 'Save the current file.', details: 'Writes changes from the buffer to the file on disk.' },
  { slug: 'command-q', key: ':q', mode: 'COMMAND', category: 'File Operations', description: 'Quit the editor.', details: 'Closes the current file and exits Vim, but will fail if there are unsaved changes.' },
  { slug: 'command-q-bang', key: ':q!', mode: 'COMMAND', category: 'File Operations', description: 'Quit without saving.', details: 'Force-quits the editor, discarding any unsaved changes.' },
  { slug: 'command-wq', key: ':wq', mode: 'COMMAND', category: 'File Operations', description: 'Save and quit.', details: 'Writes changes to the disk and then exits the editor.' },
  { slug: 'command-x', key: ':x', mode: 'COMMAND', category: 'File Operations', description: 'Save and quit (only if modified).', details: 'Similar to :wq, but only writes to disk if the buffer has been changed.' },

  // Window Management
  { slug: 'normal-ctrl-w-s', key: 'Ctrl+w s', mode: 'NORMAL', category: 'Windows', description: 'Split window horizontally.', details: 'Splits the current viewport into two horizontal windows.' },
  { slug: 'normal-ctrl-w-v', key: 'Ctrl+w v', mode: 'NORMAL', category: 'Windows', description: 'Split window vertically.', details: 'Splits the current viewport into two vertical windows.' },
  { slug: 'normal-ctrl-w-w', key: 'Ctrl+w w', mode: 'NORMAL', category: 'Windows', description: 'Switch between windows.', details: 'Cycles focus between the currently open split windows.' },
  { slug: 'normal-ctrl-w-q', key: 'Ctrl+w q', mode: 'NORMAL', category: 'Windows', description: 'Close current window.', details: 'Closes the window currently in focus.' },

  // Tabs
  { slug: 'command-tabnew', key: ':tabnew', mode: 'COMMAND', category: 'Tabs', description: 'Open a new tab.', details: 'Creates a new, empty tab page.' },
  { slug: 'normal-gt', key: 'gt', mode: 'NORMAL', category: 'Tabs', description: 'Go to next tab.', details: 'Switches to the tab page on the right.' },
  { slug: 'normal-gT', key: 'gT', mode: 'NORMAL', category: 'Tabs', description: 'Go to previous tab.', details: 'Switches to the tab page on the left.' },

  // Insert Mode Specifics
  { slug: 'insert-escape', key: 'Escape', mode: 'INSERT', category: 'General', description: 'Exit Insert mode.', details: 'Returns you to Normal mode. This is the most frequently used key in Vim.' },
  { slug: 'insert-ctrl-c', key: 'Ctrl+c', mode: 'INSERT', category: 'General', description: 'Exit Insert mode (alternative).', details: 'A fast alternative to Escape, returning you to Normal mode.' },
  { slug: 'insert-ctrl-w', key: 'Ctrl+w', mode: 'INSERT', category: 'Editing', description: 'Delete word before cursor.', details: 'Deletes the word immediately to the left of the cursor while remaining in Insert mode.' },
  { slug: 'insert-ctrl-u', key: 'Ctrl+u', mode: 'INSERT', category: 'Editing', description: 'Delete to start of line.', details: 'Deletes all text from the cursor to the beginning of the line while remaining in Insert mode.' },
];
