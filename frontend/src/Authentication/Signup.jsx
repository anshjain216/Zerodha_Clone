import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
export default function Signup() {
    const [Username,setUsername] = useState("");
    const [Email,setEmail] = useState("");
    const [Password,setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handlesignup = async (e)=>{
      try{
        setLoading(true);
        e.preventDefault();
      let res = await axios.post("http://localhost:3000/signup",{
        Username:Username,
        Email:Email,
        Password:Password
      });
      localStorage.setItem("userId",res.data.id);
      localStorage.setItem("token",res.data.token);

      setLoading(false);
      window.location.href="http://localhost:5173/";
      }catch(err){
        console.log(err);
        alert("Signup failed");
        setLoading(false);
      }
      

    }
  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">
      <div className="row w-100">
        <div className="col-md-4"></div>

        <div className="col-md-4">
          <div className="card shadow-lg border-0 p-4">
            
            {/* Logo */}
            <div className="text-center mb-4">
              <img src="kite-logo.svg" alt="Logo" width="80" />
              <h4 className="mt-3 fw-bold">Create Account</h4>
              <p className="text-muted small">Sign up to get started</p>
            </div>

            {/* Form */}
            <form>
              <div className="mb-3">
                <label className="form-label">Enter Username</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your Username"
                  value={Username}
                  onChange={(e)=>setUsername(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter email"
                  value={Email}
                  onChange={(e)=>setEmail(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter password"
                  value={Password}
                  onChange={(e)=>setPassword(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary w-100 mt-2" onClick={handlesignup}>
                {loading? "Loading...":"Signup"}
              </button>
            </form>

            {/* Footer */}
            <div className="text-center mt-3">
              <small>
                Already have an account?{" "}
                <Link to="/login">
                  Login
                </Link>
                
              </small>
            </div>

          </div>
        </div>

        <div className="col-md-4"></div>
      </div>
    </div>
  );
}