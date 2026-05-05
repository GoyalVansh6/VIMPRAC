export interface Exercise {
  id: string;
  title: string;
  instruction: string;
  initialText: string;
  type?: 'match-text' | 'reach-target';
  targetText?: string;
  targetCursor?: { row: number; col: number };
  timeLimit?: number;
}

export const exercises: Exercise[] = [
  {
    id: '1-delete-line',
    title: 'Delete a Line',
    instruction: "Use the 'j' key to move down, then press 'dd' to delete the line containing 'DELETE ME'.",
    initialText: "Keep this line.\nDELETE ME\nKeep this line too.",
    targetText: "Keep this line.\nKeep this line too.",
    type: 'match-text'
  },
  {
    id: '2-delete-character',
    title: 'Delete a Character',
    instruction: "Move to the typo using 'j' and 'l'. Then press 'x' to delete the extra 'x'.",
    initialText: "Here is a normal line.\nThis linxe has a typo.\nAnother normal line.",
    targetText: "Here is a normal line.\nThis line has a typo.\nAnother normal line.",
    type: 'match-text'
  },
  {
    id: '3-insert-mode',
    title: 'Insert Mode',
    instruction: "Move to the second line. Press 'A' to append at the end of the line. Type ' is awesome!' and press Escape.",
    initialText: "Vim\nVim\nVim",
    targetText: "Vim\nVim is awesome!\nVim",
    type: 'match-text'
  },
  {
    id: '4-open-line',
    title: 'Open a New Line',
    instruction: "Move to the first line. Press 'o' to open a line below. Type 'Second line' and press Escape.",
    initialText: "First line\nThird line",
    targetText: "First line\nSecond line\nThird line",
    type: 'match-text'
  },
  {
    id: '5-replace-word',
    title: 'Replace a Word',
    instruction: "Move to the word 'bad'. Press 'cw' to change it. Type 'good' and press Escape.",
    initialText: "This is a bad example.",
    targetText: "This is a good example.",
    type: 'match-text'
  },
  {
    id: '6-time-attack-w',
    title: 'Time Attack: Jump to Word',
    instruction: "Use 'w', 'e', or 'b' to jump to the highlighted character before the timer runs out!",
    initialText: "The quick brown fox jumps over the lazy dog.",
    type: 'reach-target',
    targetCursor: { row: 0, col: 16 }, // 'f' in fox
    timeLimit: 5
  }
];
