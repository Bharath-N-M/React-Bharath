import RestaurantCard,{withPromotedLabel} from "./RestaurantCard";
import { useEffect, useState } from "react";
import ShimmerUI from "./ShimmerUI";
import resList from "../utils/mockData";
import {Link} from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
// import Cart from "./Favourite.js";
import { useOutletContext } from "react-router";
// const Body = () =>{
//     const [listOfRestaurant,setListOfRestaurant]=useState([]);
//     const [filteredListOfRes,setFilteredListOfRes]=useState([]);
//     const [searchText,setSearchText]=useState("");
    
//     useEffect(() => {
//         fetchData();
//     },[]);

//     const fetchData=async() => {
//         const data=await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.879175&lng=77.64662109999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
//         const json = await data.json();// ✅ FIX
//         console.log(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
//         setListOfRestaurant(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);

//         setFilteredListOfRes(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
//     }
//     const onlineStatus=useOnlineStatus();
//     if(onlineStatus ===false){
//         return(
//             <h2>Looks like you're offline.Please check your Internet Connection!!</h2>
//         )
//     }
//     return (listOfRestaurant.length===0) ? <ShimmerUI/> : (
//          //terinary operator (JAVA)
//         <div className="Body">
//             <div className="search">
//                 <input type="text" className="search-box" value={searchText} onChange={(val) => {
//                     setSearchText(val.target.value);
//                 }}></input>

//                 <button type="submit" className="btn" onClick={()=>{
//                     const filteredSearch=listOfRestaurant.filter((res)=>res.info.name.includes(searchText));
//                     setFilteredListOfRes(filteredSearch);
//                     setSearchText("");
//                 }}
//                 >Search</button>

//                 <button type="submit" className="filter-btn" onClick={()=> {
//                     const filteredList=listOfRestaurant.filter((res)=>res.info.avgRating>4);
//                     setFilteredListOfRes(filteredList);
//                 }}>Top Rated Restaurant</button>

//             </div>
//             <div className="res-container">
//                 {
//                     filteredListOfRes.map((restaurant) => 
//                     <Link className="card-link" key={restaurant.info.id} to={"/restuarants/go"}><RestaurantCard resData={restaurant}/></Link>
//                 )}
//             </div>
//         </div>
//     )
// }

// export default Body;

// let [listOfRestaurant,setListOfRestaurant ]=useState(resList);

//       return(
//           <div className="body">
//               <div className="search">
//                   <input type="text" className="input"></input>
//                   <button type="submit" className="btn">Search</button>
//                 <button className="filter-btn" onClick={()=> {
//                     const filteredList=listOfRestaurant.filter((res)=>res.resRating>4.0);
//                     console.log(filteredList);
//                     setListOfRestaurant(filteredList);
//                 }}>Top Rated Restaurant</button>
//             </div>
            
//             <div className="res-container">
//                 {
//                     listOfRestaurant.map((restaurant) => (
//                         <RestaurantCard key={restaurant.resId} resData={restaurant}/>
//                     ))
//                 }
//             </div>
//         </div>
//     )


// const Body=()=>{
//     const [listOfRestaurant,setListOfRestaurant]=useState([]);
//     const [searchText,setSearchText]=useState("");
//     const [filteredListOfRes,setFilteredListOfRes]=useState([]);
//     console.log("Rendering");
//     useEffect(()=>{
//         fetchData();
//     },[]);

//     const fetchData=async()=>{
//         const data= await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.879175&lng=77.64662109999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
//         const json=await data.json();

//         console.log(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
//         setListOfRestaurant(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
//         setFilteredListOfRes(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);

//     } 
//     return (filteredListOfRes.length===0)? <ShimmerUI/> : (
//         <div className="Body">
//             <div className="search">
//                 <input type="text" className="search-box" value={searchText} onChange={(e)=>{
//                     setSearchText(e.target.value);
//                 }}/>

//                 <button type="submit" className="btn" onClick={()=>{
//                     const filterdSearch=listOfRestaurant.filter((res)=>res.info.name.toLowerCase().includes(searchText.toLowerCase()));
//                     setFilteredListOfRes(filterdSearch);
//                     setSearchText("");
//                 }}>Search</button>

//                 <button type="submit" className="filter-btn" onClick={()=>{
//                     const filteredList=listOfRestaurant.filter((res)=>res.info.avgRating>4.0);
//                     setFilteredListOfRes(filteredList);
//                 }}>Top Rated Restaurants</button>

//             </div>
//             <div className="res-container">
//                 {
//                     filteredListOfRes.filter((val)=>val?.info?.id).map((res)=>
//                         <RestaurantCard key={res.info.id} resData={res}/>
//                     )  
//                 }
//             </div>
//         </div>
//     );
// }

const Body=()=>{
    const [listOfRestaurant,setListOfRestaurant]=useState([]);
    const [searchText,setSearchText]=useState("");

    const [filteredListOfRes,setFilteredListOfRes]=useState([]);

    const PromotedListOfRes=withPromotedLabel(RestaurantCard);

    useEffect(()=>{
        fetchData();
    },[]);

    const fetchData=async()=>{
        const data=await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.879175&lng=77.64662109999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
        const json=await data.json();
        console.log(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        setListOfRestaurant(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        setFilteredListOfRes(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
    }
    

    const onlineStatus=useOnlineStatus();
    if(onlineStatus ===false){
        return(
            <h2 className="font-bold font-serif">Looks like you're offline. Please check your Internet Connection!!</h2>
        )
    }
    return (listOfRestaurant.length===0) ? <div className="flex-wrap"><ShimmerUI/></div>:(
        <div className="p-4">
            <div className=" justify-center flex gap-2.5">
                <div>
                <input type="text" className=" px-4 border border-black " value={searchText} onChange={(val)=>{
                    setSearchText(val.target.value);
                }}/>
                </div>

                <div>
                <button type="submit" className="px-4 border border-0.5 border-black font-serif" onClick={()=>{
                    const filterdSearch=listOfRestaurant.filter((res)=>res.info.name.includes(searchText));
                    setFilteredListOfRes(filterdSearch);
                    setSearchText("");
                    console.log(listOfRestaurant);
                }}>Search</button>
                </div>

                <div>
                <button type="submit" className="px-4 border border-0.5 border-black font-serif" onClick={()=>{
                    const filteredList=listOfRestaurant.filter((res)=>res.info.avgRating>=4.0);
                    setFilteredListOfRes(filteredList);
                }}>Top Rated Restaurants</button>
                </div>
            </div>
            
        
            <div className="flex flex-wrap">
                {
                    filteredListOfRes.map((res)=>{
                        return(
                            <div key={res.info.id}>
                                 { res.info.cuisines.length >= 4 ? (<PromotedListOfRes resData={res}/> ) : ( <RestaurantCard resData={res} /> )}
                            </div>
                        )    
                    })
                }
            </div>
            
        </div>
        
    )
}
export default Body;