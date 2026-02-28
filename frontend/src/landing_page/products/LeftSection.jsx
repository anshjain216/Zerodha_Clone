function LeftSection({imageUrl,pName,pDescription,trydemo,learnmore,ongoogle,onapple}){
    return(
        <div className="container py-5">
            <div className="row">
                <div className="col-5">
                    <img src={imageUrl} alt="" />
                </div>
                <div className="col-2"></div>
                <div className="col-5 p-4 mt-5">
                    <h1 className="text-center">{pName}</h1>
                    <p className="pt-3" >{pDescription}</p>
                    <div className="text-center my-5">
                        <a href={trydemo} className="px-5">Try demo <i class="fa-solid fa-arrow-right"></i></a>
                        <a href={learnmore} className="px-5">Learn more <i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                    <div className="text-center my-5">
                        <a href={ongoogle} className="px-5"><img src="googlePlayBadge.svg" alt="" /></a>
                        <a href={onapple} className="px-5"><img src="appstoreBadge.svg" alt="" /></a>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default LeftSection;