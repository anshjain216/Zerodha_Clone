import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

function ProductPage() {
  return (
    <>
    <Hero/>
    <LeftSection
      imageUrl="kite.png"
      pName="Kite"
      pDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
      trydemo=""
      learnmore=""
      ongoogle=""
      onapple=""
    />
    <RightSection
      imageUrl="console.png"
      pName="Console"
      pDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
      learnmore=""
    />
    <LeftSection
      imageUrl="coin.png"
      pName="Coin"
      pDescription="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
      trydemo=""
      learnmore=""
      ongoogle=""
      onapple=""
    />
     <RightSection
      imageUrl="kiteconnect.png"
      pName="Kite Connect API"
      pDescription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
      learnmore=""
    />
    <LeftSection
      imageUrl="varsity.png"
      pName="Varsity mobile"
      pDescription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
      trydemo=""
      learnmore=""
      ongoogle=""
      onapple=""
    />
    <p style={{textAlign:"center",fontSize:"1.5rem", color:"black",marginTop:"2.5rem",marginBottom:"3.5rem" }}>Want to know more about our technology stack? Check out the <a href="" style={{textDecoration:"none"}}>Zerodha.tech</a> blog.</p>
    <Universe/>
    </>
  );
}

export default ProductPage;