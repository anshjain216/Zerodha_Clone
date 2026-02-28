import React from "react";

function CreateTicket() {
  return (
    <div className="container my-5">

      <h2 className="mb-4 pb-5">
        To create a ticket, select a relevant topic
      </h2>

      <div className="row">

        {/* Column 1 */}
        <div className="col-md-4 mb-4">
          <h5 className="fw-bold mb-3">
            <i class="fa-solid fa-circle-plus"></i>
            Account Opening
          </h5>

          <ul className="list-unstyled">
            <li><a href="#" className="text-decoration-none d-block mb-2">Online Account Opening</a></li>
            <li><a href="#" className="text-decoration-none d-block mb-2">Offline Account Opening</a></li>
            <li><a href="#" className="text-decoration-none d-block mb-2">Company, Partnership and HUF Account Opening</a></li>
            <li><a href="#" className="text-decoration-none d-block mb-2">NRI Account Opening</a></li>
            <li><a href="#" className="text-decoration-none d-block mb-2">Charges at Zerodha</a></li>
            <li><a href="#" className="text-decoration-none d-block mb-2">Zerodha IDFC FIRST Bank 3-in-1 Account</a></li>
            <li><a href="#" className="text-decoration-none d-block mb-2">Getting Started</a></li>
          </ul>
        </div>

        {/* Column 2 */}
        <div className="col-md-4 mb-4">
          <h5 className="fw-bold mb-3">
            <i class="fa-solid fa-child"></i>
            Your Zerodha Account
          </h5>

          <ul className="list-unstyled">
            <li><a href="#" className="text-decoration-none d-block mb-2">Login Credentials</a></li>
            <li><a href="#" className="text-decoration-none d-block mb-2">Account Modification and Segment Addition</a></li>
            <li><a href="#" className="text-decoration-none d-block mb-2">DP ID and bank details</a></li>
            <li><a href="#" className="text-decoration-none d-block mb-2">Your Profile</a></li>
            <li><a href="#" className="text-decoration-none d-block mb-2">Transfer and conversion of shares</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="col-md-4 mb-4">
          <h5 className="fw-bold mb-3">
            <i class="fa-solid fa-chart-area"></i>
            Your Zerodha Account
          </h5>

          <ul className="list-unstyled">
            <li><a href="#" className="text-decoration-none d-block mb-2">Margin/leverage, Product and Order types</a></li>
            <li><a href="#" className="text-decoration-none d-block mb-2">Kite Web and Mobile</a></li>
            <li><a href="#" className="text-decoration-none d-block mb-2">Trading FAQs</a></li>
            <li><a href="#" className="text-decoration-none d-block mb-2">Corporate Actions</a></li>
            <li><a href="#" className="text-decoration-none d-block mb-2">Sentinel</a></li>
            <li><a href="#" className="text-decoration-none d-block mb-2">Kite API</a></li>
            <li><a href="#" className="text-decoration-none d-block mb-2">Pi and other platform</a></li>
            <li><a href="#" className="text-decoration-none d-block mb-2">Stockreports+</a></li>
            <li><a href="#" className="text-decoration-none d-block mb-2">GTT</a></li>
          </ul>
        </div>

      </div>
      <div className="row my-5">

  {/* Funds */}
  <div className="col-md-4 mb-4">
    <h5 className="fw-bold mb-3">
      <i class="fa-regular fa-credit-card"></i>
      Funds
    </h5>

    <ul className="list-unstyled">
      <li><a href="#" className="text-decoration-none d-block mb-2">Adding Funds</a></li>
      <li><a href="#" className="text-decoration-none d-block mb-2">Fund Withdrawal</a></li>
      <li><a href="#" className="text-decoration-none d-block mb-2">eMandates</a></li>
      <li><a href="#" className="text-decoration-none d-block mb-2">Adding Bank Accounts</a></li>
    </ul>
  </div>


  {/* Console */}
  <div className="col-md-4 mb-4">
    <h5 className="fw-bold mb-3">
      <i class="fa-brands fa-mixer"></i>
      Console
    </h5>

    <ul className="list-unstyled">
      <li><a href="#" className="text-decoration-none d-block mb-2">Reports</a></li>
      <li><a href="#" className="text-decoration-none d-block mb-2">Ledger</a></li>
      <li><a href="#" className="text-decoration-none d-block mb-2">Portfolio</a></li>
      <li><a href="#" className="text-decoration-none d-block mb-2">60 Day Challenge</a></li>
      <li><a href="#" className="text-decoration-none d-block mb-2">IPO</a></li>
      <li><a href="#" className="text-decoration-none d-block mb-2">Referral Program</a></li>
    </ul>
  </div>


  {/* Coin */}
  <div className="col-md-4 mb-4">
    <h5 className="fw-bold mb-3">
      <i class="fa-solid fa-coins"></i>
      Coin
    </h5>

    <ul className="list-unstyled">
      <li><a href="#" className="text-decoration-none d-block mb-2">Understanding Mutual Funds</a></li>
      <li><a href="#" className="text-decoration-none d-block mb-2">About Coin</a></li>
      <li><a href="#" className="text-decoration-none d-block mb-2">Buying and Selling through Coin</a></li>
      <li><a href="#" className="text-decoration-none d-block mb-2">Starting an SIP</a></li>
      <li><a href="#" className="text-decoration-none d-block mb-2">Managing your Portfolio</a></li>
      <li><a href="#" className="text-decoration-none d-block mb-2">Coin App</a></li>
      <li><a href="#" className="text-decoration-none d-block mb-2">Moving to Coin</a></li>
      <li><a href="#" className="text-decoration-none d-block mb-2">Government Securities</a></li>
    </ul>
  </div>

</div>
    </div>
  );
}

export default CreateTicket;