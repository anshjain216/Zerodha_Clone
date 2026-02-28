import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  let [selectedMenu, setselectedMenu] = useState(0);
  let [dropdown, setdropdown] = useState(false);

  let menuchanged = (idx) => {
    setselectedMenu(idx);
  };

  let flipdropdown = () => {
    setdropdown(!dropdown);
  };

  return (
    <nav className="w-full bg-white border-b border-gray-200 shadow-sm h-12 flex items-center px-4 ">

      {/* Left: Indices */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] text-gray-500 font-semibold uppercase tracking-wide">NIFTY 50</span>
          <span className="text-[12px] font-bold text-red-500">18181.75</span>
          <span className="text-[11px] text-red-400">-104.75 (-0.57%)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">SENSEX</span>
          <span className="text-[12px] font-bold text-red-500">61560.64</span>
          <span className="text-[11px] text-red-400">-371.83 (-0.60%)</span>
        </div>
      </div>

      {/* Center: Kite Logo */}
      <div className="flex-1 flex justify-center">
        <img src="kite-logo.svg" className="w-[35px]" alt="logo" />
      </div>

      {/* Right: Nav Links + Icons */}
      <div className="flex items-center">
        {[
          { label: "Dashboard", to: "/", idx: 0 },
          { label: "Orders", to: "/orders", idx: 1 },
          { label: "Holdings", to: "/holdings", idx: 2 },
          { label: "Positions", to: "/positions", idx: 3 },
          { label: "Funds", to: "/funds", idx: 4 },
          { label: "Apps", to: "/apps", idx: 5 },
        ].map(({ label, to, idx }) => (
          <Link
            key={idx}
            to={to}
            onClick={() => menuchanged(idx)}
            className={`px-3 h-12 flex items-center text-[12.5px] border-b-2 transition-colors duration-150 ${
              selectedMenu === idx
                ? "border-blue-500 text-blue-600 font-semibold"
                : "border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300"
            }`}
          >
            {label}
          </Link>
        ))}

        {/* User */}
        <div
          className="flex items-center gap-2 ml-2 pl-2 border-l border-gray-200 hover:cursor-pointer"
          onClick={flipdropdown}
        >
          <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center text-white text-[11px] font-bold">
            US
          </div>
          <span className="text-[11.5px] text-gray-600">DEMOUSER</span>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>

    </nav>
  );
}