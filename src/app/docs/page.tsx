import Link from 'next/link';
import { keybindings } from '@/data/keybindings';

export const metadata = {
  title: 'Vim Keybindings Documentation',
  description: 'A comprehensive guide to Vim keybindings.',
};

export default function DocsIndex() {
  // Group keybindings by category
  const grouped = keybindings.reduce((acc, kb) => {
    if (!acc[kb.category]) {
      acc[kb.category] = [];
    }
    acc[kb.category].push(kb);
    return acc;
  }, {} as Record<string, typeof keybindings>);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#111111] text-gray-800 dark:text-gray-300 p-8 md:p-24 selection:bg-blue-500/30">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors mb-8"
        >
          ← Back to Editor
        </Link>

        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 mb-4 tracking-tight">
          Vim Keybindings
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-12 text-lg max-w-2xl">
          Browse our comprehensive documentation of Vim keybindings. Select a command to view detailed instructions.
        </p>

        <div className="space-y-16">
          {Object.entries(grouped).map(([category, items]) => (
            <section key={category}>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 border-b border-gray-200 dark:border-white/10 pb-2">
                {category}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((kb) => (
                  <Link
                    key={kb.slug}
                    href={`/docs/${kb.slug}`}
                    className="block group bg-white dark:bg-[#1e1e1e] border border-gray-200 dark:border-white/5 rounded-xl p-5 hover:bg-gray-50 dark:hover:bg-[#252526] hover:border-blue-400 dark:hover:border-blue-500/50 transition-all duration-200"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <code className="px-2 py-1 bg-gray-100 dark:bg-black/50 text-green-600 dark:text-green-400 rounded-md font-mono text-sm border border-gray-200 dark:border-white/5">
                        {kb.key}
                      </code>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${kb.mode === 'NORMAL' ? 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300' :
                          kb.mode === 'INSERT' ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300' :
                            'bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300'
                        }`}>
                        {kb.mode}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                      {kb.description}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
