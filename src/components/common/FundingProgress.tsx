interface FundingProgressProps {
  raised: number;
  goal: number;
  currency?: string;
  projectStatus: string;
  setIsFundModalOpen: () => void;
  setIsPartnerModalOpen: () => void;
}

const FundingProgress = ({ raised, goal, projectStatus,
  setIsFundModalOpen, setIsPartnerModalOpen, currency = '$' }: FundingProgressProps) => {
  const percentage = Math.min((raised / goal) * 100, 100);
  const remaining = Math.max(goal - raised, 0);

  return (
    <nav className="lg:fixed bg-soil-100
     lg:top-3 p-6 right-0 overflow-hidden h-90
     z-50 lg:right-2 w-full lg:w-72
     shadow-md border-1 rounded-xl
     border-soil-200">

      <h3 className="text-xl font-serif font-bold text-soil-900! mb-4">Funding Progress</h3>

      <div className="mb-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-soil-600">Raised</span>
          <span className="font-bold text-soil-900">{currency}{raised.toLocaleString()}</span>
        </div>
        <div className="w-full bg-soil-200 rounded-full h-3 overflow-hidden">
          <div
            className="bg-leaf-600 h-3 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <div className="flex justify-between text-sm mt-2">
          <span className="text-soil-600">Goal</span>
          <span className="text-soil-700">{currency}{goal.toLocaleString()}</span>
        </div>
      </div>

      <div className="flex justify-between items-center mb-4 py-3 bg-soil-50 rounded-lg px-4">
        <span className="text-soil-600 text-sm">Remaining</span>
        <span className="font-bold text-harvest-600">{currency}{remaining.toLocaleString()}</span>
      </div>

      <div className="flex flex-col gap-3">
        {projectStatus !== 'running' ? (
          <button
            onClick={() => setIsFundModalOpen(true)}
            className="w-full bg-leaf-600 hover:bg-leaf-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200">
            Fund this project
          </button>
        ) : (
          <button
            onClick={() => setIsPartnerModalOpen(true)}
            className="w-full bg-aqua-600 hover:bg-aqua-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200">
            Partner with us
          </button>
        )}


      </div>

    </nav>
  );
};

export default FundingProgress;
