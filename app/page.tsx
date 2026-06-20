'use client';

import { useState } from 'react';
import Link from 'next/link';
import StudyForm from '@/components/StudyForm';
import PlanCard from '@/components/PlanCard';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGeneratePlan = async (formData: { subject: string; topics: string; examDate: string }) => {
    setIsLoading(true);
    setError(null);
    setGeneratedPlan(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }

      setGeneratedPlan(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent tracking-tight">
            PrepWise AI
          </h1>
          <p className="text-gray-500 mt-1 text-sm md:text-base">
            Smart, personalized schedules optimized for your deadlines.
          </p>
        </div>
        <Link
          href="/plans"
          className="inline-flex items-center gap-1 bg-white/70 backdrop-blur-sm hover:bg-white text-indigo-600 font-semibold py-2 px-5 rounded-full shadow-sm hover:shadow-md transition-all duration-200 border border-indigo-100"
        >
          View Saved Plans
          <span className="text-lg">→</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <h2 className="text-lg font-bold text-gray-700 mb-3 flex items-center gap-2">
              <span className="w-1 h-6 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full"></span>
              Create New Plan
            </h2>
            <StudyForm onSubmit={handleGeneratePlan} isLoading={isLoading} />
          </div>
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-lg font-bold text-gray-700 mb-3 flex items-center gap-2">
            <span className="w-1 h-6 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full"></span>
            Your Schedule Output
          </h2>

          {isLoading && (
            <div className="bg-white/10 backdrop-blur-sm p-10 rounded-2xl border border-indigo-100 text-center text-gray-500 animate-pulse shadow-sm">
              <div className="flex flex-col items-center gap-3">
                <svg className="animate-spin h-8 w-8 text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Structuring your modules...</span>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50/80 backdrop-blur-sm text-red-700 p-4 rounded-2xl border border-red-200 text-sm shadow-sm">
              <span className="font-semibold">⚠️ {error}</span>
            </div>
          )}

          {!isLoading && !generatedPlan && !error && (
            <div className=" backdrop-blur-sm border-2 border-dashed border-indigo-200 p-12 text-center rounded-2xl text-gray-400 font-medium shadow-sm">
              <div className="text-4xl mb-2">📋</div>
              Fill in the subject and topic inputs to construct your schedule blueprint.
            </div>
          )}

          {generatedPlan && (
            <div className="animate-fadeInUp">
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-800 p-4 rounded-2xl mb-5 text-sm font-medium border border-emerald-200 shadow-sm flex items-center gap-2">
                <span className="text-lg">✅</span> Success! Your study plan has been generated and securely saved.
              </div>
              <PlanCard plan={generatedPlan} />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}