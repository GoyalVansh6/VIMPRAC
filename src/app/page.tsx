import { VimEditor } from '@/components/VimEditor';
import Link from 'next/link';

export const metadata = {
  title: 'Vim Practice App',
  description: 'Practice your Vim keybindings in a sleek, web-based editor.',
};

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-[#111111] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-200 via-gray-50 to-gray-100 dark:from-gray-800 dark:via-[#111111] dark:to-black flex flex-col items-center justify-center p-4 sm:p-8 md:p-24 selection:bg-blue-500/30">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 mb-4 text-center tracking-tight">
          Vim Practice
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-center mb-8 max-w-2xl mx-auto text-base md:text-lg">
          Master your keybindings. Improve your workflow. Start typing to interact with the editor.
        </p>

        <div className="flex justify-center space-x-4 mb-12">
          <Link
            href="/docs"
            className="px-6 py-2.5 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-all backdrop-blur-sm"
          >
            Keybinding Docs
          </Link>
          <Link
            href="/exercises"
            className="px-6 py-2.5 bg-green-600/20 hover:bg-green-600/40 border border-green-500/30 rounded-lg text-sm font-medium text-green-400 hover:text-green-300 transition-all backdrop-blur-sm shadow-[0_0_15px_rgba(34,197,94,0.1)] hover:shadow-[0_0_20px_rgba(34,197,94,0.3)]"
          >
            Interactive Exercises
          </Link>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-green-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative">
            <VimEditor />
          </div>
        </div>
      </div>
    </main>
  );
}
