import {useState,useEffect} from "react";
import RestaurantCategory from "./RestaurantCategory";
const RestaurantMenu = () => { 
  const [showIndex,setShowIndex]=useState(-1);
  const sections = [
    {
      title: "Recommended",
      items: ["Biryani","Burgers","soft Drinks"]
    },
    {
      title: "Cuisines",
      items: ["French","Italian","Indian"],
    },
  ];
  return (
    <div className="text-center p-4">
      <h2 className="font-bold text-3xl font-serif">Restaurant</h2>
      <h3 className="font-semibold text-2xl font-serif">The Cuisines</h3>
      { 
          sections.map((section,index)=><RestaurantCategory key={index} resData={section} showItems={index===showIndex ? true : false} setShowIndex={()=>setShowIndex(index)}/>)
      }
    </div>
  );
};

export default RestaurantMenu;

// set(openIndex===index?null : index)

    // const [showItems,setShowItems]=useState(false);
    // const handleClick = ()=>{
    //     setShowItems(!showItems);
    // }