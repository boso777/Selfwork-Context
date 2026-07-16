import { useContext, useState , useEffect } from "react";
import { UserContext } from "../context/UserContext";


export default function Register(){

    
    const [info, setInfo] = useState({name:"" , mail:""});

    const { data, updateData } = useContext(UserContext);

    const handleSubmit = (e) => {
        e.preventDefault(); 
        updateData("name", info.name); 
        updateData("mail", info.mail); 
    };


    return(<>
    <form onSubmit={handleSubmit}>
        <div>
        <label htmlFor="">Full Name </label>
        <input type="text" onChange={(e) => setInfo({...info, name: e.target.value})} />
        </div>
        <div>
        <label htmlFor="">Email Address </label>
        <input type="text" onChange={(e) => setInfo({...info, mail: e.target.value})} />
        </div>
        <button type="submit">Register</button>
        
    </form>
    </>)
}