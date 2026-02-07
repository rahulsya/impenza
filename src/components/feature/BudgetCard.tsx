export const BudgetCard = () => {
  return (
    <div className="flex flex-col p-5 shadow-lg bg-[linear-gradient(135deg,#008530_0%,#50C868_100%)] rounded-3xl">
      <div>
        <div className="text-sm text-green-100">Budget February 2024</div>
        <div className="text-2xl font-bold text-white">Rp 1.000.000</div>
      </div>
      <div className="flex items-center gap-2 pt-4">
        <div className="flex flex-col">
          <span className="text-xs text-white/90 uppercase tracking-wider font-semibold">
            Spent
          </span>
          <span className="text-white font-medium">Rp 500.000</span>
        </div>
        <div className="w-px h-8 bg-white/20 mx-2"></div>
        <div className="flex flex-col">
          <span className="text-xs text-white uppercase tracking-wider font-semibold">
            Remaining
          </span>
          <span className="text-white font-medium">Rp 500.000</span>
        </div>
      </div>
    </div>
  );
};
