import { IMG_CDN_URL } from "../utils/constants";
import { Link } from "react-router-dom";
import { useOutletContext } from "react-router";
const RestaurantCard = ({ resData }) => {
  const {
    cloudinaryImageId,
    name,
    avgRating,
    cuisines,
    costForTwo,
    sla,
    isOpen
  } = resData.info;
 
  return (
    <div className="py-2 m-4 p-4 w-66 h-110 border border-black rounded-md hover:bg-gray-100 hover:border-2">
      {/* <div className="pb-2 flex justify-end">
        <button type="submit" className="w-7 border border-black text-center font-serif font-semibold cursor-pointer text-xl hover:text-gray-200 hover:bg-gray-800 bg-gray-200 text-gray-800 rounded-lg" onClick={()=>{addToCart(resData)}}><div className="flex justify-center items-center">☆</div></button>
      </div> */}
      <img
        className="w-full h-45 rounded-md"
        src={IMG_CDN_URL + cloudinaryImageId}
        alt={name}
      />

      <Link  to={"/restaurants/go"} state={{ resData}} className="">
      <div className="p-2 text-center ">
        <h3 className="font-bold font-serif">{name}</h3>
        <h4 className="p-0.5 ">{cuisines.slice(0,6).join(", ")}</h4>
        <h4 className="p-0.5 ">{costForTwo}</h4>
        <h4 className="p-0.5 ">⭐ {avgRating}</h4>
        <h4 className="p-1">Get in {sla.slaString} Minutes</h4>
      </div>
      </Link>
      
    </div>
    
  );
};

export const withPromotedLabel = (RestaurantCard)=> {
  return (props)=>{ 
    return (
      <div>
        <label className="absolute bg-gray-800 text-gray-200 ml-5 mt-13 rounded-lg font-serif w-24 text-center">Promoted</label>
        <RestaurantCard {...props}/>
      </div>
    )
  }
}
export default RestaurantCard;

// export const RestaurantCard1 = ({ resData }) => {
//   const {
//     cloudinaryImageId,
//     name,
//     avgRating,
//     cuisines,
//     costForTwo,
//     sla,
//     isOpen
//   } = resData.info;
 
//   return (
//     <div className="py-2 m-4 p-4 w-62.5 h-100 border border-black rounded-md hover:bg-gray-100 hover:border-2">
//       <img
//         className="w-full h-45 rounded-md"
//         src={IMG_CDN_URL + cloudinaryImageId}
//         alt={name}
//       />

//       <Link  to={"/restaurants/go"} state={{ resData}}>
//       <div className="p-2 text-center ">
//         <h3 className="font-bold font-serif">{name}</h3>
//         <h4 className="p-0.5 ">{cuisines.slice(0,6).join(", ")}</h4>
//         <h4 className="p-0.5 ">{costForTwo}</h4>
//         <h4 className="p-0.5 ">⭐ {avgRating}</h4>
//         <h4 className="p-1">Get in {sla.slaString} Minutes</h4>
//       </div>
//       </Link>
//     </div>
    
//   );
// };


// const { cartItems, setCartItems } = useOutletContext();
    // const addToCart = (res) => {
    //   const exist=cartItems.some(items => (items.info.id===res.info.id));
    //   if(!exist){
    //     setCartItems(prev => [...prev,{...res}]);
    //     console.log(cartItems);
    //   }
    // };


    // const { cartItems, setCartItems } = useOutletContext();
    // const addToCart = (res) => {
    //     setCartItems(prev => [...prev,
    //     {
    //     ...res
    //     }
        
    // ]);
    // console.log(cartItems);
    // };