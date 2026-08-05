// import React from 'react';
// class UserClass extends React.Component{
//     constructor(props){
//         super(props);
//         this.state={
//             userInfo:{
//                 name:"Dummy",
//                 location:"place"
//             }
//         }
//         // console.log("Child Constructor");
//     }
    
//     async componentDidMount(){
//         const data=await fetch("https://api.github.com/users/Bharath-N-M");
//         const json=await data.json();
//         console.log(json);
//         this.setState({userInfo:json});
//     }
    

//     render(){
//         // const {name,location,contact}=this.props;
//         const {count,count1} = this.state;
//         const{name,location}=this.state.userInfo;
//         // console.log("Child Render");
//         return( 
//             <div  className="user-card">
                
//                 <h2>Name:{name}</h2>
//                 <h2>Location:{location}</h2>
//                 <h2>Contact: {"Bharath@gmail.com"}</h2>
//             </div> 
//         )
        
//     }
// }
// export default UserClass;
import React from 'react';
import UserContext from '../utils/UserContext';
class UserClass extends React.Component{
    constructor(props){
        super(props);
        this.state={
            userInfo:{
                name:"Dummy",
                location:"place",
                html_url:"null"
            }
        }

    }
    async componentDidMount(){
        const data=await fetch("https://api.github.com/users/Bharath-N-M");
        const json=await data.json();
        console.log(json);
        this.setState({userInfo:json});
    }
    render(){
        // const {name,location}=this.props;
        const {name,location,html_url}=this.state.userInfo;
        return(
            <div className="user-card">
                <h2>Name: {name}</h2>
                <div>
                    <UserContext.Consumer>
                        {(data)=><h3>{data.loggedInUser}</h3>}
                    </UserContext.Consumer>
                </div>
                <h3>Location: {location}</h3>
                <h3>GitHub: <a target='_blank' href={html_url}>{html_url}</a></h3>
            </div>
        )
    }
}
export default UserClass;