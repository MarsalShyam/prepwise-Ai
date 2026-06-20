interface StudyTask {
  day: string;
  focus: string;
  tasks: string[];
}

interface PlanCardProps {
  plan: {
    id: string;
    subject: string;
    topics: string;
    exam_date: string;
    plan_content: StudyTask[] | { schedule: StudyTask[] };
  };
}

export default function PlanCard({ plan }: PlanCardProps) {
  const scheduleArray = Array.isArray(plan.plan_content)
    ? plan.plan_content
    : (plan.plan_content as any).schedule || [];

  return (
    <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/30 hover:shadow-xl transition-shadow duration-300">
      <div className="border-b border-gray-100 pb-4 mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h3 className="text-xl font-extrabold text-gray-800 flex items-center gap-2">
            <span className="text-2xl">📖</span>
            {plan.subject}
          </h3>
          <p className="text-sm text-gray-500 mt-0.5 flex items-center gap-1">
            <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full">Topics</span>
            {plan.topics}
          </p>
        </div>
        <span className="bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm inline-flex items-center gap-1">
          <span>📅</span> {new Date(plan.exam_date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })}
        </span>
      </div>

      <div className="grid gap-4">
        {scheduleArray.map((item: StudyTask, idx: number) => (
          <div
            key={idx}
            className="group bg-gradient-to-br from-gray-50 to-white/50 p-4 rounded-xl border border-gray-100 hover:border-indigo-200 transition-colors duration-200"
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold">
                {idx + 1}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-indigo-700 text-sm tracking-wide flex items-center gap-2">
                  {item.day}
                  <span className="text-xs font-normal text-gray-400">—</span>
                  <span className="text-gray-700 font-medium">{item.focus}</span>
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {item.tasks.map((task, tIdx) => (
                    <li key={tIdx} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-indigo-400 mt-0.5">▸</span>
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}