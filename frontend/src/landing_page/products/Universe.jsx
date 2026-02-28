function Universe() {
    return (
        <div className="container text-center py-5">
            <h1 className="fs-2 pb-3">The Zerodha Universe</h1>
            <p className="fs-5">Extend your trading and investment experience even further with our partner platforms    </p>
            <div className="row py-5">
                <div className="col-1"></div>
                <div className="col-10">
                    <div className="row justify-content-evenly">

                        <div className="col-md-3 text-center">
                            <img src="zerodhaFundhouse.png" alt="" style={{ width: "90%", marginBottom: "1.5rem" }} />
                            <p>
                                Our asset management venture that is creating simple and transparent
                                index funds to help you save for your goals.
                            </p>
                        </div>

                        <div className="col-md-3 text-center">
                            <img src="sensibullLogo.svg" alt="" style={{ width: "90%", marginBottom: "1.5rem" }} />
                            <p>
                                Options trading platform that lets you create strategies, analyze
                                positions, and examine data points like open interest, FII/DII, and more.
                            </p>
                        </div>

                        <div className="col-md-3 text-center">
                            <img src="tijori.svg" alt="" style={{ width: "80%", marginBottom: "1.5rem" }} />
                            <p>
                                Investment research platform that offers detailed insights on stocks,
                                sectors, supply chains, and more.
                            </p>
                        </div>

                    </div>
                    <div className="row justify-content-evenly pt-5">

                        <div className="col-md-3 text-center">
                            <img src="streakLogo.png" alt="" style={{ width: "90%", marginBottom: "1.5rem" }} />
                            <p>
                                Systematic trading platform
                                that allows you to create and backtest
                                strategies without coding.
                            </p>
                        </div>

                        <div className="col-md-3 text-center">
                            <img src="smallcaseLogo.png" alt="" style={{ width: "90%", marginBottom: "1.5rem" }} />
                            <p>
                                Thematic investing platform
                                that helps you invest in diversified
                                baskets of stocks on ETFs.
                            </p>
                        </div>

                        <div className="col-md-3 text-center">
                            <img src="dittoLogo.png" alt="" style={{ width: "80%", marginBottom: "1.5rem" }} />
                            <p>
                                Personalized advice on life
                                and health insurance. No spam
                                and no mis-selling.
                            </p>
                        </div>

                    </div>
                </div>
                <div className="col-1"></div>
            </div>
             <button type="button" class="btn btn-primary" style={{width:"20%", margin:"0 auto"}}>Signup Now for free</button>
        </div>
    )
}
export default Universe;