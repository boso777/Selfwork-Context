import { createContext, useState } from "react";

export const UserContext = createContext();

export function UserContextProvider({children}){

    const [data, setData] = useState({ name: "", mail: "" });

    const updateData = (key, value) => {
    setData((prev) => ({ ...prev, [key]: value }));
    };


    return (
        <UserContext.Provider value={{data , updateData}}>
            {children}
        </UserContext.Provider>
    )
    

}