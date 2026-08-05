import React from "react";
import ReactDOM from "react-dom/client";
import { logo_url } from "./utils/constants";
import { useState,useEffect } from "react"; 

const resList = [
  {
    resId:"1111",
    resName: "MEGHANA FOODS",
    cuision: "Briyani, North India",
    resImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGXfzmQQZTFhbhj_67hS6vcRuC5DSPpFzgDw&s",
    resRating: "4.4",
    delTime: "30",
  },
  {
    resId:"2222",
    resName: "KFC",
    cuision: "Burger, Fast Food",
    resImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdQ-7Nxi1xqSO6ohdiNZIoXtYJ85eZlyVv6g&s",
    resRating: "3.7",
    delTime: "15",
  },
  {
    resId:"3333",
    resName: "KANNUR FOODS",
    cuision: "Fish Fry, Sea Foods",
    resImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWyReH-INt5u2yGc2Lpgq9JNbzniGoH-m1Zw&s",
    resRating: "4.2",
    delTime: "25",
  },
  {
    resId:"4444",
    resName: "PIZZA HUT",
    cuision: "Pizza, Italian",
    resImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTsEwH2Ua3OeukpAIUNTA9P2wCsNyJ4GG5Hg&s",
    resRating: "4.0",
    delTime: "20",
  },
  {
    resId:"5555",
    resName: "DOMINOS",
    cuision: "Pizza, Fast Food",
    resImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQh6AfPBPPpCgTVG0ZbjlQ3h3dMKEcFPsaRMQ&s",
    resRating: "3.8",
    delTime: "18",
  },
  {
    resId:"6666",
    resName: "SUBWAY",
    cuision: "Sandwich, Healthy Food",
    resImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc4z7cwcs_fMmq5gAV1BWtQnaDpvAFebXNnA&s",
    resRating: "4.1",
    delTime: "22",
  },
  {
    resId:"7777",
    resName: "MC DONALDS",
    cuision: "Burgers, Beverages",
    resImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRviElmz7ghOrpLN4soIOUm5qHyEaLM5VB5MA&s",
    resRating: "4.3",
    delTime: "17",
  },
];
const Header= ()=>{
    return(<div className="header">
        <div className="logo-container">
            <img className="logo" src={logo_url}/>
        </div>
        <div className="title">
            <h1 className="hd">FEED YOURSELF</h1>
        </div>
        <div className="nav-items">
            <ul>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
                <li>Cart</li>
            </ul>
        </div>
    </div> 
)}
const IMG_CDN_URL =
  "https://media-assets.swiggy.com/swiggy/image/upload/";

const RestaurantCard = ({ resData }) => {
  const {
    name,
    cloudinaryImageId,
    cuisines,
    avgRating,
    sla
  } = resData.info;

  return (
    <div className="res-card">
      <img
        className="res-logo"
        src={IMG_CDN_URL + cloudinaryImageId}
        alt={name}
      />

      <div className="res-details">
        <h3>{name}</h3>
        <h4>{cuisines.join(", ")}</h4>
        <h4>⭐ {avgRating}</h4>
        <h4>Get in {sla.deliveryTime} Minutes</h4>
      </div>
    </div>
  );
};
const Body = () =>{
    const [listOfRestaurant,setListOfRestaurant]=useState(resList);
    useEffect(() => {
        fetchData();
    },[]);
    const fetchData=async() => {
        const data=await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.879175&lng=77.64662109999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
        
        const json = await data.json();
         // ✅ FIX
        console.log("FULL JSON:", json);
        setListOfRestaurant(json.data.cards[4].card.card.gridElements.infoWithStyle.restaurants)
    }
    return(
        <div className="Body">
            <div className="search">
                <input type="text"></input>
                <button type="submit" className="btn">Search</button>
                <button type="submit" className="filter-btn" onClick={()=>{
                    const filteredList=resList.filter((res)=>res.resRating>4.0);
                    setListOfRestaurant(filteredList);
                }}>Top Rated Restaurant</button>
            </div>
            <div className="res-container">
                {
                listOfRestaurant.map((restaurant) => 
                <RestaurantCard key={restaurant.info.id} resData={restaurant}/>
            )}
            </div>

        </div>
    )
}
const App = () => {
    return(<div>
        <Header/>
        <Body/>
    </div>)
}
const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(<App/>)

