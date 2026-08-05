import {useEffect, useState} from "react";
// const useOnlineStatus = () =>{
//     const [onlineStatus,setOnlineStatus]=useState(true);//to dynamically track the internet connection

    
//     //check if online or offline
//     useEffect(()=> {
//         window.addEventListener("offline",()=>{
//             setOnlineStatus(false);
//         })
//         window.addEventListener("online",()=>{
//             setOnlineStatus(true);
//         })
//     },[])//why useEffect is this checks only once, whenever the page is render

//     //returning the status
//     return onlineStatus; 
// }


const useOnlineStatus=()=>{
    const [onlineStatus,setOnlineStatus]=useState(true);
    useEffect(()=>{
        window.addEventListener("offline",()=>{
            setOnlineStatus(false);
        })
        window.addEventListener("online",()=>{
            setOnlineStatus(true);
        })
    },[])
    return onlineStatus;
}
export default useOnlineStatus;