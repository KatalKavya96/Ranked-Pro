export default function SolvedStats({ solved, attempts }: { solved: number; attempts: number }) {
    const accuracy = attempts ? Math.round((solved / attempts) * 100) : 0;
    return (
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card">
          <div className="text-sm text-gray-500">Solved</div>
          <div className="mt-1 text-2xl font-semibold">{solved}</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-500">Attempts</div>
          <div className="mt-1 text-2xl font-semibold">{attempts}</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-500">Accuracy</div>
          <div className="mt-1 text-2xl font-semibold">{accuracy}%</div>
        </div>
      </div>
    );
  }
  