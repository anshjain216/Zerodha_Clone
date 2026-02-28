const Summary = () => {
  return (
    <div className="p-12 font-sans text-gray-800">
      {/* Greeting */}
      <h2 className="text-[28px] font-normal mb-6">Hi, User!</h2>
      <hr className="border-gray-200 mb-10" />

      {/* Equity Section */}
      <h3 className="text-base font-medium text-gray-400 mb-8 uppercase tracking-widest">Equity</h3>
      <div className="flex items-start mb-10">
        <div className="flex-1 border-r border-gray-200 pr-12">
          <p className="text-5xl font-light mb-3">3.74k</p>
          <p className="text-sm text-gray-400">Margin available</p>
        </div>
        <div className="flex-1 pl-12 space-y-3">
          <div className="flex gap-6 text-base">
            <span className="text-gray-400 w-40">Margins used</span>
            <span className="font-medium">0</span>
          </div>
          <div className="flex gap-6 text-base">
            <span className="text-gray-400 w-40">Opening balance</span>
            <span className="font-medium">3.74k</span>
          </div>
        </div>
      </div>

      <hr className="border-gray-200 mb-10" />

      {/* Holdings Section */}
      <h3 className="text-base font-medium text-gray-400 mb-8 uppercase tracking-widest">Holdings (13)</h3>
      <div className="flex items-start">
        <div className="flex-1 border-r border-gray-200 pr-12">
          <p className="text-5xl font-light text-green-500 mb-3">
            1.55k <span className="text-xl text-green-400">+5.20%</span>
          </p>
          <p className="text-sm text-gray-400">P&L</p>
        </div>
        <div className="flex-1 pl-12 space-y-3">
          <div className="flex gap-6 text-base">
            <span className="text-gray-400 w-40">Current Value</span>
            <span className="font-medium">31.43k</span>
          </div>
          <div className="flex gap-6 text-base">
            <span className="text-gray-400 w-40">Investment</span>
            <span className="font-medium">29.88k</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Summary;