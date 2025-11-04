import { createContext, useState } from 'react';



export const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const[username, setUsername] = useState("");
    //GLOBAL STATE GUNCELLENIYOR
    const checkUser = (name) => setUsername(name)

    return(
        <AuthContext.Provider value={{username,checkUser}}>
            {children}
        </AuthContext.Provider>
    )
}
