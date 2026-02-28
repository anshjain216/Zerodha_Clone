function RightSection({imageUrl,pName,pDescription,learnmore}){
    return(
        <div className="container py-3">
            <div className="row">
                <div className="col-5 p-5  mt-5">
                    <h1 className="text-center">{pName}</h1>
                    <p className="pt-3" >{pDescription}</p>
                    <div className="text-center my-5">
                        <a href={learnmore} className="px-5">Learn more <i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>
            <div className="col-2"></div>
            
                <div className="col-5 ">
                <img src={imageUrl} alt="product image" style={{width:"100%"}}/>
            </div>
            </div>
            
        </div>
    )
}
export default RightSection;