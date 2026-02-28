function Pricing() {
  

  return (
    <div className="container" style={{marginBottom:"100px"}}>
      <div className="row">
        <div className="col-5">
           <h1 className="mb-3 fs-2">Unbeatable pricing</h1>
          <p>
            We pioneered the concept of discount broking and price <br /> transparency
            in India. Flat fees and no hidden charges.
          </p>
           <a href="" style={{textDecoration:"none"}}>See pricing <i class="fa-solid fa-arrow-right" ></i></a>
        </div>
        
        <div className="col-7">
          <div className="row">
            <div className="col-4 d-flex align-items-center">
                  <img src="pricing-eq.svg" alt="0 pricing image" style={{width:"70%"}}/>
              <p className="text-muted mb-0 pt-4" style={{fontSize:"10px"}}>Free account<br />opening</p>
                
             
            </div>
            <div className="col-4 d-flex align-items-center">
                  <img src="pricing-eq.svg" alt="0 pricing image" style={{width:"70%"}}/>
              <p className="text-muted mb-0 pt-4" style={{fontSize:"10px"}}>Free equity delivery</p>
                
             
            </div>
            <div className="col-4 d-flex align-items-center">
                  <img src="other-trades.svg" alt="0 pricing image" style={{width:"70%"}}/>
              <p className="text-muted mb-0 pt-4" style={{fontSize:"10px"}}>Intraday and<br />F&O</p>
                
             
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Pricing