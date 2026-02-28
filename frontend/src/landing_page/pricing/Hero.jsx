import OpenAccount from "../OpenAccount";
function Hero(){
    return (
        <div className="container">
            <div className="row text-center my-5 py-5">
                <h1 className="pb-2 fs-2">Charges</h1>
                <p className="fs-3">List of all charges and taxes</p>
            </div>
            <div className="row text-center mb-5 pb-5">
                
                <div className="col p-1">
                    <img src="pricing0.svg" alt="" />
                    <h1 className="fs-2 pb-2">Free equity delivery</h1>
                    <p className="px-4 fs-6">All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                </div>
                <div className="col p-1">
                    <img src="other-trades.svg" alt="" />
                    <h1 className="fs-2 pb-2">Intraday and F&O trades</h1>
                    <p className="px-4 fs-6">Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                </div>
                <div className="col p-1">
                    <img src="pricing0.svg" alt="" />
                    <h1 className="fs-2 pb-2">Free direct MF</h1>
                    <p className="px-4 fs-6">All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                </div>
                
            </div>
            <OpenAccount/>
        </div>
    )
}
export default Hero;