export default function ProtectRoutes({children}){
    const token = localStorage.getItem("token");
    console.log("Token inside dashboard:", localStorage.getItem("token"));
    // if(!token){
    //     window.location.href="http://localhost:5174/login";
    //     return null;
    // }
    return children;

}