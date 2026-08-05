import {useState} from 'react';
const User =(props) => {
    const[count]= useState(0);
    const[count1]= useState(1);
    return(
        <div className="user-card">
            {/* <h2>Name: Bharath</h2>
            <h3>Location: Namakkal</h3>
            <h3>Contact: 9384539789</h3> */}
            <h2>Count: {count}</h2>
            <h2>Count1: {count1}</h2>
            <h2>Name: {props.name}</h2>
            <h3>Location: {props.location}</h3>
            <h3>Contact: {props.contact}</h3>
        </div>
    )
}
export default User;