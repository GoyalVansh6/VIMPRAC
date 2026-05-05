import { keybindings } from '@/data/keybindings';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { VimEditor } from '@/components/VimEditor';

// Generate static params so these pages are pre-rendered
export function generateStaticParams() {
  return keybindings.map((kb) => ({
    slug: kb.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const kb = keybindings.find((k) => k.slug === slug);
  if (!kb) {
    return { title: 'Not Found' };
  }
  return {
    title: `Vim Keybinding: ${kb.key} (${kb.mode} mode)`,
    description: kb.description,
  };
}

export default async function KeybindingDocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const kb = keybindings.find((k) => k.slug === slug);

  if (!kb) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#111111] text-gray-800 dark:text-gray-300 p-8 md:p-12 lg:p-24 selection:bg-blue-500/30">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/docs"
          className="inline-flex items-center text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors mb-8 md:mb-12"
        >
          ← Back to Documentation
        </Link>

        <div className="bg-white dark:bg-[#1e1e1e] rounded-2xl p-6 md:p-12 border border-gray-200 dark:border-white/10 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-[0.02] dark:opacity-5 font-mono text-[10rem] leading-none pointer-events-none select-none group-hover:scale-110 group-hover:opacity-[0.05] dark:group-hover:opacity-10 transition-all duration-500">
            {kb.key}
          </div>

          <div className="relative z-10">
            <div className="flex items-center space-x-4 mb-6">
              <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${kb.mode === 'NORMAL' ? 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300' :
                kb.mode === 'INSERT' ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300' :
                  'bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300'
                }`}
              >
                {kb.mode} MODE
              </span>
              <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">
                {kb.category}
              </span>
            </div>

            <div className="flex items-end space-x-4 mb-8">
              <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white font-mono bg-gray-100 dark:bg-black/30 px-6 py-4 rounded-xl border border-gray-200 dark:border-white/5 inline-block shadow-inner">
                {kb.key}
              </h1>
            </div>

            <h2 className="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 mb-6">
              {kb.description}
            </h2>

            <div className="prose prose-invert prose-lg mb-12">
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {kb.details}
              </p>
            </div>

            <div className="border-t border-gray-200 dark:border-white/10 pt-8">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                <span className="bg-blue-500/20 text-blue-400 p-2 rounded-lg mr-3 shadow-[0_0_15px_rgba(59,130,246,0.2)]">⌨️</span>
                Try it out interactively
              </h3>
              
              {kb.example && (
                <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-500/20 rounded-lg">
                  <p className="text-blue-800 dark:text-blue-300 font-medium text-sm">
                    <strong className="text-blue-600 dark:text-blue-400 uppercase tracking-wider text-xs mr-2">Goal:</strong>
                    {kb.example.instruction}
                  </p>
                </div>
              )}
              
              <div className="relative rounded-xl overflow-hidden shadow-2xl ring-1 ring-gray-200 dark:ring-white/10 mt-6 bg-white dark:bg-black">
                <VimEditor 
                  initialText={kb.example?.initialText || `Practice using the '${kb.key}' command here.\nMove the cursor around and give it a try.\n\nVim is awesome!`} 
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
