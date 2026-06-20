import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import PlanCard from '@/components/PlanCard';

export const revalidate = 0;

async function getSavedPlans() {
  const { data, error } = await supabase
    .from('study_plans')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching plans:', error);
    return [];
  }
  return data;
}

export default async function PlansPage() {
  const plans = await getSavedPlans();

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-800 transition"
          >
            <span>←</span> Back to Planner Dashboard
          </Link>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mt-1">
            Saved Study Collections
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
            📚 Total Tracks: {plans.length}
          </span>
        </div>
      </div>

      {plans.length === 0 ? (
        <div className=" backdrop-blur-sm border p-12 text-center rounded-2xl text-gray-400 shadow-sm">
          <div className="text-5xl mb-3">📭</div>
          No existing schedules found. Go back to create your first item!
        </div>
      ) : (
        <div className="space-y-4">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
      )}
    </main>
  );
}