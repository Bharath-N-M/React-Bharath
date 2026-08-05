// import User from './User';
import UserClass from './UserClass';
import React from "react";
// const About=()=>{
    // return(<div className='about'>
    //         <div className="Dummy">
    //             <h1>About</h1>
    //             <h2>This is our About page</h2>
    //         </div>
    //         <div>
    //             {/* <User name={"BharathNatesan (Function)"} location={"Namakkal"} contact={"9384539789"}/> */}
    //             <UserClass name={"BharathNatesan (Class)"} location={"Namakkal"} contact={"9944291787"}/>
    //         </div>
    //     </div>
    // )
// }
class About extends React.Component{
    constructor(props){
        super(props);
        console.log("Parent Constructor");
    }
    componentDidMount(){
        console.log("Parent component Mounted");
    }
    render(){
        console.log("Parent Render");
        return(<div className="m-4 p-4 border border-black">
            <div className="Dummy">
                <h1 className='font-bold text-3xl font-serif'>About: </h1>
                <h2 className='m-4 text-2xl font-serif'>This is our About page</h2>
            </div>
            <div className='m-4 font-semibold font-serif'>
                {/* <User name={"BharathNatesan (Function)"} location={"Namakkal"} contact={"9384539789"}/> */}
                <UserClass name={"BharathNatesan (Class)"} location={"Namakkal"} contact={"9944291787"}/>
                {/* <UserClass/> */}
            </div>
        </div>
    )
    }
}
export default About;