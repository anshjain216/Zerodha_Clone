import { watchlist } from "../data/data.js";
import { useState } from "react";
import BarChartIcon from "@mui/icons-material/BarChart";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";

const WatchList = () => {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <div className="bg-white flex items-start justify-center p-6 ml-20 border-l border-r border-gray-200 shadow-md min-h-screen">
      <div className="w-80 bg-gray-50 rounded-lg overflow-hidden border border-gray-300 shadow-md">

        {/* Search Container */}
        <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-300 bg-gray-100">
          <input
            type="text"
            name="search"
            id="search"
            placeholder="Search eg: infy, bse, nifty fut weekly, gold mcx"
            className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none py-1"
          />
          <span className="text-xs text-gray-500 whitespace-nowrap font-mono">{watchlist.length} / 50</span>
        </div>

        {/* List */}
        <ul className="divide-y divide-gray-200">
          {watchlist.map((stock, idx) => (
            <li
              key={idx}
              className="relative flex items-center justify-between px-4 py-3 hover:bg-gray-100 cursor-pointer transition-colors duration-100"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {/* Stock Name */}
              <span className={`text-sm font-semibold ${stock.isDown ? "text-red-500" : "text-green-600"}`}>
                {stock.name}
              </span>

              {/* Price + Percent (hidden on hover) */}
              {hoveredIdx !== idx && (
                <div className="flex flex-col items-end">
                  <span className="text-sm font-mono text-gray-800">{stock.price.toFixed(2)}</span>
                  <span className={`text-xs font-medium ${stock.isDown ? "text-red-500" : "text-green-500"}`}>
                    {stock.percent}
                  </span>
                </div>
              )}

              {/* Action Buttons (shown on hover) */}
              {hoveredIdx === idx && (
                <div className="flex items-center gap-1">
                  <button className="bg-blue-500 hover:bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded transition-colors duration-100">
                    Buy
                  </button>
                  <button className="bg-red-400 hover:bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded transition-colors duration-100">
                    Sell
                  </button>
                  <button className="border border-gray-300 bg-white hover:bg-gray-100 text-gray-600 p-1 rounded transition-colors duration-100">
                    <BarChartIcon style={{ fontSize: 16 }} />
                  </button>
                  <button className="border border-gray-300 bg-white hover:bg-gray-100 text-gray-600 p-1 rounded transition-colors duration-100">
                    <MoreHorizIcon style={{ fontSize: 16 }} />
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
};

export default WatchList;