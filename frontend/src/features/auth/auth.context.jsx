import { createContext ,useState,useEffect} from "react";
import { getme } from "./Services/auth.api";


export const AuthContex=createContext()
export const AuthProvider=({children})=>{
    const [user, setuser] = useState(null)
    // true until we know whether the cookie belongs to a logged in user
    const [loading, setloading] = useState(true)

    useEffect(()=>{
        getme()
            .then((data)=>setuser(data.user))
            .catch(()=>setuser(null))
            .finally(()=>setloading(false))
    },[])

    return (
        <AuthContex.Provider value={{user,setuser,loading,setloading}}>
            {children}

        </AuthContex.Provider>
    )

}
