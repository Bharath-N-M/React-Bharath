import { createBrowserRouter } from "react-router-dom";
import { logo_url } from "../utils/constants";
import {useState} from "react";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import { useContext } from "react";
import UserContext from "../utils/UserContext";
import { useOutletContext } from "react-router";

const Header=({cartItems})=>{
    const [btnName,setBtnName]=useState("Login");
    const onlineStatus=useOnlineStatus();

    const data=useContext(UserContext);
    console.log(data);
    return (
        <div className="flex justify-between  border-2 border-black relative">
            <div className="w-48">
                <img className="logo" src={logo_url}/>
            </div>
            <div className="title py-5 ">
                <h1 className="font-medium text-4xl font-serif py-3">FEED YOURSELF</h1>
            </div>
            <div className="">
                <ul className="flex py-2">
                    <li className="p-3.5 m-3.5 font-serif">{onlineStatus===true ? "Online : 🟢" : "Offline : 🔴"} </li>
                    <li className="p-3.5 m-3.5 font-serif"><Link to="/">Home</Link></li>
                    <li className="p-3.5 m-3.5 font-serif"><Link to="/about">About</Link></li>
                    <li className="p-3.5 m-3.5 font-serif"><Link to="/contact">Contact</Link></li>
                    <li className="p-3.5 m-3.5 font-serif"><Link to="/grocery">Grocery</Link></li>
                    {/* <li className="p-3.5 m-3.5 font-serif"><Link to="/cart">Favourites[{cartItems.length}]</Link></li> */}
                    <li className="p-3.5 m-3.5 font-serif"><Link to="/cart">Cart</Link></li>
                   <button type="submit" className={`p-4.5 m-4.5 font-serif rounded-2xl h-10 flex items-center justify-start" ${btnName==="Login"?"bg-green-300" :"bg-red-300"}`} onClick={()=>{
                    setBtnName(btnName==="Login"?"Logout":"Login")}}>{btnName}</button>
                
                    {/* {btnName==="Login"?<Link to="/login">{btnName}</Link>:"Logout"}</button> */}

                {(btnName==="Logout")?
                        <li className="p-3.5 m-3.5 font-serif">{data.loggedInUser}</li>: null
                   }
                </ul>
                {/* <label className="absolute bottom-3 right-56 font-serif font-sans">UserName : </label>
                <input type="text" className="mx-4 px-1 absolute bottom-3 right-4 border border-black " value={userName} onChange={(e)=>setUserNmae(e.target.value)}/>  */} 
            </div>   
        </div>
        
    )
}

// const Header=()=>{
//     const [btnName,setBtnName]=useState("Login");
//     const onlineStatus=useOnlineStatus();
//     return (
//         <div className="header">
//             <div className="logo-container">
//                 <img className="logo" src={logo_url}/>
//             </div>
//             <div className="title">
//                 <h1 className="hd">FEED YOURSELF</h1>
//             </div>
//             <div className="nav-items">
//                 <ul>
//                     <li>{onlineStatus===true ? "Online : 🟢" : "Offline : 🔴"} </li>
//                     <li><Link to="/">Home</Link></li>
//                     <li><Link to="/about">About</Link></li>
//                     <li><Link to="/contact">Contact</Link></li>
//                     <li><Link to="/grocery">Grocery</Link></li>
//                     <li>Cart</li>
//                     <button type="submit" className="login-btn" onClick={()=>{
//                         const ans=(btnName=="Login"?"Logout":"Login");
//                         setBtnName(ans);
//                     }}>{btnName}</button>
//                 </ul>
//             </div>
//         </div>
//     )
// }
export default Header;