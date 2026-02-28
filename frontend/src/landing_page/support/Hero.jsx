function Hero() {
    return (
        <div className="container-fluid py-5" style={{ backgroundColor: "#3B77C2" }}>

            <div className="container text-white">

                {/* Top Row */}
                <div className="d-flex justify-content-between align-items-center mb-5">
                    <h5 className="mb-0">Support Portal</h5>
                    <a href="#" className="text-white text-decoration-underline">
                        Track Tickets
                    </a>
                </div>

                <div className="row">

                    {/* Left Section */}
                    <div className="col-md-7">

                        <h2 className="mb-4 fw-normal">
                            Search for an answer or browse help topics <br />
                            to create a ticket
                        </h2>

                        {/* Search Input */}
                        <input
                            type="text"
                            className="form-control form-control-lg mb-4 py-3"
                            placeholder="Eg: how do i activate F&O, why is my order getting rejected.."
                        />

                        {/* Quick Links */}
                        <div className="d-flex flex-wrap gap-4">
                            <a href="#" className="text-white text-decoration-underline">
                                Track account opening
                            </a>
                            <a href="#" className="text-white text-decoration-underline">
                                Track segment activation
                            </a>
                            <a href="#" className="text-white text-decoration-underline">
                                Intraday margins
                            </a>
                            <a href="#" className="text-white text-decoration-underline">
                                Kite user manual
                            </a>
                        </div>

                    </div>

                    {/* Right Section */}
                    <div className="col-md-5 mt-5 mt-md-0">

                        <h3 className="mb-4">Featured</h3>

                        <ol>
                            <li className="mb-3">
                                <a href="#" className="text-white text-decoration-underline">
                                    Current Takeovers and Delisting - January 2024
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-white text-decoration-underline">
                                    Latest Intraday leverages - MIS & CO
                                </a>
                            </li>
                        </ol>

                    </div>

                </div>

            </div>

        </div>
    )
}
export default Hero;