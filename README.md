# Nameste React

# Parcel

- Dev Build
- local Sever
- HMR = Hot Module Replacement
- File Watching Algorith - written in c++
- Caching - Faster Builds
- Image Optimization
- Minification
- Bundling
- Compressing
- Consistent Hashing
- Code Splitting
- Differential Bundling - support older browsers
- Diagnostic
- Error Handling ( more clarifications )
- HTTPs
- Tree Shaking - remove unused code
- Different dev and prod bundles


/Header
    -Logo
    -Navigation
/ Body
    -search
    -Restaur  antContainer
        -RestaurantCard
            -img
            -name of res,star rating,cuisine, delivery time
/Footer
    -Copyright
    -Links
    -Address

<!-- // const [listOfRestaurant,setListOfRestaurant]=useState(resList);
    // return(
    // <div className="body">
    //     <div className="search">
    //         <input type="text"></input>
    //         <button type="submit" className="btn">Search</button>
    //         <button type="submit" className="Filter-btn" onClick={()=>{
    //             const filteredList=resList.filter((res)=>res.resRating>4);
    //             setListOfRestaurant(filteredList);
    //         }
                
    //         }>Top Rated Restaurant</button>
    //     </div>
    //     <div className="res-container">
    //         {
    //             listOfRestaurant.map((restaurant)=>(
    //                 <RestaurantCard key={restaurant.resId} resData={restaurant}/>
    //             ))
    //         }
    //        </div>
    // </div>
    // ) -->
# React Hooks
(Normal JS utility functions)
- useState() - Superpowerful State Variables in react
- useEffect() -  

# API
https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.879175&lng=77.64662109999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING
"https://api.github.com/users/Bharath-N-M"

// if(resMenu===null) <ShimmerUI/>;
    // const {name,cuisines,costForTwo}=resMenu?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants;
    // const {itemCards}=resMenu?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[2]?.card?.card;


<!-- <h2>Count: {count}</h2>
    <button className='count-btn' onClick={()=>{
        this.setState({count:count+1})
    }}>Count inc</button> --> -->