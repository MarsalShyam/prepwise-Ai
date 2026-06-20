import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'PrepWise AI - Smart Study Planner',
  description: 'AI-assisted generation of study timetables and learning tracks.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <body className="min-h-screen text-gray-800 antialiased">
        <header className="bg-white/10 backdrop-blur-sm border-b border-white/20 shadow-sm sticky top-0 z-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">📚</span>
              <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 text-xl tracking-tight">
                PrepWise
              </span>
              <span className="text-sm font-medium text-gray-400 hidden sm:inline">AI</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400 hidden sm:block">⚡ Smart Scheduling</span>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            </div>
          </div>
        </header>
        {children}
        <footer className="max-w-6xl mx-auto px-4 py-6 text-center text-xs text-gray-400 border-t border-gray-200/50 mt-12">
          Built with ❤️ using Next.js &amp; Tailwind
        </footer>
      </body>
    </html>
  );
}