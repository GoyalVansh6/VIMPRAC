import { keybindings } from '@/data/keybindings';
import { notFound } from 'next/navigation';
import Link from 'next/link';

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
    <div className="min-h-screen bg-[#111111] text-gray-300 p-8 md:p-24 selection:bg-blue-500/30">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/docs"
          className="inline-flex items-center text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors mb-12"
        >
          ← Back to Documentation
        </Link>

        <div className="bg-[#1e1e1e] rounded-2xl p-8 md:p-12 border border-white/10 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 font-mono text-[10rem] leading-none pointer-events-none select-none group-hover:scale-110 group-hover:opacity-10 transition-all duration-500">
            {kb.key}
          </div>

          <div className="relative z-10">
            <div className="flex items-center space-x-4 mb-6">
              <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${kb.mode === 'NORMAL' ? 'bg-gray-800 text-gray-300' :
                kb.mode === 'INSERT' ? 'bg-blue-900/50 text-blue-300' :
                  'bg-purple-900/50 text-purple-300'
                }`}
              >
                {kb.mode} MODE
              </span>
              <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">
                {kb.category}
              </span>
            </div>

            <div className="flex items-end space-x-4 mb-8">
              <h1 className="text-5xl md:text-6xl font-extrabold text-white font-mono bg-black/30 px-6 py-4 rounded-xl border border-white/5 inline-block shadow-inner">
                {kb.key}
              </h1>
            </div>

            <h2 className="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 mb-6">
              {kb.description}
            </h2>

            <div className="prose prose-invert prose-lg">
              <p className="text-gray-400 leading-relaxed">
                {kb.details}
              </p>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10">
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-4">
                Want to practice?
              </h3>
              <Link
                href="/"
                className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:shadow-[0_0_25px_rgba(37,99,235,0.6)]"
              >
                Open Vim Editor
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
