function Awards() {
  return (
    <div className="container " style={{marginBottom:"100px"}}>
      <div className="row">
        <div className="col-6 p-5">
          <img src="largestBroker.svg" />
        </div>
        <div className="col-6 p-5 ">
          <h1>Largest stock broker in India</h1>
          <p className="mb-5">
            2+ million Zerodha clients contribute to over 15% of all retail
            order volumes in India daily by trading and investing in:
          </p>
          <div className="row">
            <div className="col-6">
              <ul>
                <li>
                  <p>Futures and Options</p>
                </li>
                <li>
                  <p>Commodity derivatives</p>
                </li>
                <li>
                  <p>Currency derivatives</p>
                </li>
              </ul>
            </div>
            <div className="col-6">
              <ul>
                <li>
                  <p>Stocks & IPOs</p>
                </li>
                <li>
                  <p>Direct mutual funds</p>
                </li>
                <li>
                  <p>Bonds and Govt. Securities</p>
                </li>
              </ul>
            </div>
          </div>
          <img src="pressLogos.png" style={{ width: "90%",marginTop:"10px" }} />
        </div>
      </div>
    </div>
  );
}

export default Awards;

//   return (
//     <div className="container pt-5">
//       <div className="row gx-5">
//         <div className="col-6 ">
//           <img src="largestBroker.svg" alt="awards image" />
//         </div>
//         <div className="col-6 mt-5">
//           <h1>Largest stock broker in India</h1>
//           <p>2+ million Zerodha clients contribute to over 15% of all retail order volumes in India daily by trading and investing in:</p>
//           <div className="row mt-4">
//             <div className="col-6">
//               <ul className="ps-0">
//                 <li className="mb-3">Futures and Options</li>
//                 <li className="mb-3">Commodity derivatives</li>
//                 <li className="mb-3">Currency derivatives</li>
//               </ul>
//             </div>

//             <div className="col-6">
//               <ul className="ps-0">
//                 <li className="mb-3">Stocks & IPOs</li>
//                 <li className="mb-3">Direct mutual funds</li>
//                 <li className="mb-3">Bonds and Government securities</li>
//               </ul>
//             </div>
//           </div>
//           <img src="pressLogos.png" alt="press logo image" style={{ width: "90%",marginTop:"10px"}} />
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Awards