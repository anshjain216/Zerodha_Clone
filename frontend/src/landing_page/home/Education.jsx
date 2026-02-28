function Education () {
  

  return (
    <div className="container" style={{marginBottom:"100px"}}>
      <div className="row">
        <div className="col-6">
          <img src="education.svg" alt="education section image" />
        </div>
        <div className="col-6 mt-5">
           <h1 className="mb-3 fs-2">Free and open market education</h1>
           <div className="mb-5">
            <p className="mb-3">Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
            <a href="" style={{textDecoration:"none"}}>Varsity <i class="fa-solid fa-arrow-right" ></i></a>
           </div>
           
             <p className="mb-3">TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
            <a href="" style={{textDecoration:"none"}}>TradingQ&A <i class="fa-solid fa-arrow-right" ></i></a>
        </div>
      </div>
    </div>
  )
}

export default Education