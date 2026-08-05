// import { useState } from "react"
// import { RestaurantCard1 } from "./RestaurantCard";
// import { useOutletContext } from "react-router";
// // const Cart=({items=[]})=>{
// //     {
        
// //         console.log(items);
// //         return(
// //             <div>
// //                 {
// //                     items.map((res)=>( <RestaurantCard key={res.info.id} resData={res}/>))
// //                 }
// //             </div>
// //         )
        
// //     }
// // }
// // export default Cart;
// const Favourite = () => {
// const {cartItems}=useOutletContext();
//   return (
//     (cartItems===0)?<div><h2>Need to add items</h2></div>:
//     <div className="flex flex-wrap">
//       {cartItems.map((res) => {
//         console.log(res)
//         return( 
//             <RestaurantCard1 key={res.info.id} resData={res}/>
//         )})}
//     </div>
//   );
// };
// export default Cart;