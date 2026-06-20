'use client';

import { useState } from 'react';

interface StudyFormProps {
  onSubmit: (formData: { subject: string; topics: string; examDate: string }) => void;
  isLoading: boolean;
}

export default function StudyForm({ onSubmit, isLoading }: StudyFormProps) {
  const [subject, setSubject] = useState('');
  const [topics, setTopics] = useState('');
  const [examDate, setExamDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !topics || !examDate) return;
    onSubmit({ subject, topics, examDate });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className=" backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/30 space-y-5"
    >
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          Subject <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          placeholder="e.g., Computer Networks, Organic Chemistry"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full px-4 py-2.5 bg-white/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none transition-shadow"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          Topics to Cover <span className="text-red-400">*</span>
        </label>
        <textarea
          placeholder="e.g., OSI Model, TCP vs UDP, Subnetting (Separate with commas)"
          value={topics}
          onChange={(e) => setTopics(e.target.value)}
          className="w-full px-4 py-2.5 bg-white/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none transition-shadow h-24 resize-y"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          Exam Date <span className="text-red-400">*</span>
        </label>
        <input
          type="date"
          value={examDate}
          onChange={(e) => setExamDate(e.target.value)}
          min={new Date().toISOString().split('T')[0]}
          className="w-full px-4 py-2.5 bg-white/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none transition-shadow"
          required
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-2.5 px-4 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
          </span>
        ) : (
          '🚀 Generate Study Plan'
        )}
      </button>
    </form>
  );
}