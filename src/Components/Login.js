import { useEffect, useState } from "react"
import Body from "./Body";
import { useNavigate } from "react-router";

const Login=()=>{
    const [username,setUsername]=useState("");
    const [password,setPassword]=useState("");
    const [isAuth,setIsAuth]=useState(false);
    const navigate = useNavigate();

    const handle=()=>{
        // console.log("Username:",username);
        
        if(username===password){
            setIsAuth(true);
            console.log("Navigation");
            navigate("/");
        }
    }
    return(
        <div className="min-h-screen flex justify-center items-center">
            <div>
               
            </div>
            <div className="w-72 flex flex-wrap border-2 border-black bg-gray-800 items-center justify-center">
                 <h3 className="text-amber-100 font-serif font-bold text-2xl">LOGIN</h3>
                <label className="my-2 px-2 w-full font-serif text-white font-semibold">Username: </label>
                <input className="my-2 px-2 w-2/3  border border-white bg-amber-100 font-serif " value={username} onChange={e=>setUsername(e.target.value)}/>
                <label className="my-2 px-2 w-full font-serif text-white font-semibold">Password: </label>
                <input className="my-2 px-2 w-2/3 border border-white bg-amber-100 font-serif " value={password} onChange={e=>setPassword(e.target.value)}/>
                <button className="my-4 w-2/5 border border-black bg-cyan-400 font-semibold font-serif rounded-lg" onClick={handle}>Login</button>
            </div>
        </div>
    )
}
export default Login;