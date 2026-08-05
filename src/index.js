import React, { lazy, Suspense, useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import Header from "./Components/Header";
import Body from "./Components/Body";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Error from "./Components/Error";
import Favourite from "./Components/Favourite";
import { Cart } from "./Components/Cart";
import Login from "./Components/Login";
import RestaurantMenu from "./Components/RestaurantMenu";
import { createBrowserRouter , RouterProvider, Outlet} from "react-router-dom";
import UserContext from "./utils/UserContext";
import { useContexAt,useState } from "react";

const AppLayout = () => {
    const [userName,setUserName]=useState();
    const [cartItems, setCartItems] = useState([]);
    useEffect(()=>{
      const data={
        name:"Bharath"
      }
      setUserName(data.name);
    },[])
    return(
      <UserContext.Provider value={{loggedInUser:userName}}>
      <div>
        <Header cartItems={cartItems}/>
        {/* <Outlet context={{ cartItems, setCartItems }} />
         */}
         <Outlet/>
      </div>
      </UserContext.Provider>
    )
}
const Grocery = lazy(()=>import("./Components/Grocery"));
const appRouter=createBrowserRouter([
//         {
//           path: "/login",
//           element: <Login />,
//           errorElement: <Error />,
//         },
        {
          path:"/",
          element:<AppLayout/>,

          children:[
            {
              path:"/login",
              element:<Login/>
            },
            {
              path:"/",
              element:<Body/>
            },
            {
              path:"/about",
              element:<About/>
            },
            {
              path:"/contact",
              element:<Contact/>
            },
            {
              path:"/restaurants/go",
              element:<RestaurantMenu/>
            },
            {
              path:"/grocery",
              element:<Suspense><Grocery/></Suspense>
            },
            {
              path:"/cart",
              element:<Cart/>
            }
          ],
          errorElement:<Error/>  
      }
    ]);
const root=ReactDOM.createRoot(document.getElementById("root"));
// root.render(<App/>)
root.render(<RouterProvider router={appRouter}/>);














// const root=ReactDOM.createRoot(document.getElementById("root"));
// root.render(<AppLayout/>);
// const appRouter=createBrowserRouter([
//   {
//     path:"/",
//     element:<AppLayout/>,
//     children:[
//       {
//         path: "/",
//         element: <Body/>
//       }, 
//       {
//         path: "/about",
//         element:<About/>
//       },
//       {
//         path: "/contact",
//         element:<Contact/>
//       },
//       {
//         path:"/restaurants/go",
//         element: <RestaurantMenu/>
//       }
//     ],
//     errorElement:<Error/>
//   },
  
// ])








// const root = ReactDOM.createRoot(document.getElementById("root"));
// // root.render(<AppLayout/>);
// root.render(<RouterProvider router={appRouter}/>);