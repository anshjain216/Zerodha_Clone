import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";
const Positions = () => {
  const [allPositions,setAllPositions] = useState([]);
  useEffect( ()=>{
    async function fetchdata(){
       try{
      const tempposition = await axios.get("http://localhost:3000/allPositions");
      setAllPositions(tempposition.data);
    }catch(err){
      console.log(err);
    }
    }
    fetchdata();
   
    
  },[])

  return (
    <div className="p-8 max-w-4xl font-sans text-gray-800">
      <h2 className="text-xl font-normal mb-4">Positions ({allPositions.length})</h2>
      <hr className="border-gray-200 mb-4" />

      <div className="w-full overflow-x-auto mt-4 pr-8">
        <table className="w-full border-collapse text-sm">
          <thead className="bg-gray-50 border-b">
            <tr className="text-left text-gray-500">
              <th className="px-4 py-3 font-medium">Product</th>
              <th className="px-4 py-3 font-medium">Instrument</th>
              <th className="px-4 py-3 font-medium text-right">Qty.</th>
              <th className="px-4 py-3 font-medium text-right">Avg. cost</th>
              <th className="px-4 py-3 font-medium text-right">LTP</th>
              <th className="px-4 py-3 font-medium text-right">P&amp;L</th>
              <th className="px-4 py-3 font-medium text-right">Net chg.</th>
              <th className="px-4 py-3 font-medium text-right">Day chg.</th>
            </tr>
          </thead>
          <tbody>
            {allPositions.map((stock, index) => {
              const curValue = stock.price * stock.qty;
              const pnl = curValue - stock.avg * stock.qty;
              const isProfit = pnl >= 0;
              const profClass = isProfit ? "text-green-500" : "text-red-500";
              const dayClass = stock.isLoss ? "text-red-500" : "text-green-500";
              return (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-gray-500 text-xs">{stock.product}</td>
                  <td className="px-4 py-3 font-medium text-gray-800">{stock.name}</td>
                  <td className="px-4 py-3 text-right text-gray-600">{stock.qty}</td>
                  <td className="px-4 py-3 text-right text-gray-600">{stock.avg.toFixed(2)}</td>
                  <td className="px-4 py-3 text-right text-gray-600">{stock.price.toFixed(2)}</td>
                  <td className={`px-4 py-3 text-right font-medium ${profClass}`}>
                    {pnl.toFixed(2)}
                  </td>
                  <td className={`px-4 py-3 text-right font-medium ${profClass}`}>{stock.net}</td>
                  <td className={`px-4 py-3 text-right font-medium ${dayClass}`}>{stock.day}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Positions;