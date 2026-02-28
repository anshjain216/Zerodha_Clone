function Hero() {
  

  return (
     <div className="container" style={{marginBottom:"100px",marginTop:"40px"}}>
        <div className="row text-center">
            <img src="homeHero.png" alt="hero image" className="mb-5"/>
            <h1 className="mb-0">Invest in everything</h1>
            <p>Online platforms to invest in stocks, derivatives, mutual funds and more</p>
            <button type="button" class="btn btn-primary" style={{width:"20%", margin:"0 auto"}}>Signup Now</button>
        </div>
     </div>
  )
}

export default Hero;