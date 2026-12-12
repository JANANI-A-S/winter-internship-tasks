import {useContext } from "react" ;
import UserContext from "./UserContext.jsx";
function Profile(){
    const { username, age } = useContext(UserContext);
    
    return(
        <>
            <h2>Name: {username}</h2>
            <h2>Age: {age}</h2>
        </>
    );
}
export default Profile;