import { useContext } from "react";
import { AuthContex } from "../auth.context";
import { login, register, logout, getme } from "../Services/auth.api";
import { useEffect } from "react";
export const useauth = () => {
    const contex = useContext(AuthContex)
    const { user, setuser, loading, setloading } = contex

    const handlelogin = async ({ email, password }) => {
            console.log("HANDLE LOGIN CALLED");
        setloading(true)
        try {
            const data = await login({ email, password })
            console.log("LOGIN RESPONSE =>", data);

            setuser(data.user)
            console.log(data)

        }
        catch (err) {
                 console.log("LOGIN ERROR =>", err);
        }
        finally {

            setloading(false)
        }
    }
    const handleregister = async ({ username, email, password }) => {
        setloading(true)
        try{
            const data = await register({ username, email, password })
            setuser(data.user)

        }
        catch(err){
           
        }
        finally{
            setloading(false)

        }
    }
    const handlelogout = async () => {
        setloading(true)
        try{
            const data = await logout()
            setuser(null)

        }catch(err){
            // console.log(err)
        }
        finally{

            setloading(false)
        }
    }
    useEffect(()=>{
        const getandsetuser= async()=>{
            try{
                const data =await getme()
                setuser(data.user)
            }
            catch(err){
                setuser(null)
            }
            finally{
                setloading(false)
            }
        }
        getandsetuser()
        
    },[])
    return { user, loading, handleregister, handlelogin, handlelogout }

}