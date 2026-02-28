function Team(){
    return(
        <div className="container mb-5">
            <div className="row text-center mb-5"><h4>People</h4></div>
            <div className="row">
                <div className="col text-center">
                    <img src="myself.jpeg" alt="my image" style={{width:"40%",borderRadius:"50%",aspectRatio:"1/1",objectFit:"cover",filter:"grayscale(100%)"}}/>
                    <p style={{fontSize:"20px",paddingTop:"1rem",color:"black",margin:"0"}}>Ansh Jain</p>
                    <p style={{fontSize:"16px"}}>Developer</p>
                </div>
                <div className="col p-5 text-start">
                    <p style={{fontSize:"18px"}}>
                        Hi, I’m Ansh Jain, a Computer Science student from Punjab, India. I’m passionate about technology and constantly working on improving my skills in development and problem-solving. Alongside academics, I focus on fitness, discipline, and personal growth, as I believe success is about balance in all areas of life. I’m driven by curiosity, ambition, and the desire to keep getting better every day.
                    </p>
                </div>
            </div>
        </div>
    )
}
export default Team;