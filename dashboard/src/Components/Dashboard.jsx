import { Route, Routes } from "react-router-dom";
import Summary from "./Summary";
import Watchlist from "./Watchlist";
import Orders from "./Orders";
import Holdings from "./Holdings";
import Positions from "./Positions";
import Funds from "./Funds";
import Apps from "./Apps";

export default function Dashboard() {
    return (
        <div className="flex">
            <Watchlist />
            <div className="ml-[30px] mr-[30px] flex-1 mt-12 pl-4">
                <Routes>
                    <Route path="/" element={<Summary />} />
                    <Route path="/orders" element={<Orders />} />
                    <Route path="/holdings" element={<Holdings />} />
                    <Route path="/positions" element={<Positions />} />
                    <Route path="/funds" element={<Funds />} />
                    <Route path="/apps" element={<Apps />} />
                </Routes>
            </div>
        </div>
    )
}