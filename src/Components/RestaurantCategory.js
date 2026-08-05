import {useState} from "react";
const RestaurantCategory = ({resData,showItems,setShowIndex}) => {
    
    const handleClick=()=>{
        setShowIndex();
    }
    
    return(
        <div className="w-6/12 mx-auto my-4">
            <div className="bg-gray-100 shadow-lg p-4 text-center flex justify-between cursor-pointer" onClick={handleClick}>
                <span className="font-semibold text-xl text-left">{resData.title}</span>
                <span className="font-bold text-xl text-left">˅</span>
            </div>
            {showItems && <div>
                <ul>{resData.items.map((list,i)=> <li key={i} className="m-4 list-disc text-left"> {list}</li>)}</ul>
            </div>}
        </div>
    )
}
export default RestaurantCategory;