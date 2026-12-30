import { useContext, useState } from "react";
import { AuthContex } from "../auth.context";
import { login, register, logout } from "../Services/auth.api";

export const useAuth = () => {
    const contex = useContext(AuthContex)
    const { user, setuser, loading, setloading } = contex
    const [error, seterror] = useState("")

    // runs an auth request and returns true when it succeeds
    const run = async (request) => {
        setloading(true)
        seterror("")
        try {
            await request()
            return true
        }
        catch (err) {
            seterror(err.response?.data?.message || "Could not reach the server")
            return false
        }
        finally {
            setloading(false)
        }
    }

    const handlelogin = ({ email, password }) =>
        run(async () => setuser((await login({ email, password })).user))

    const handleregister = ({ username, email, password }) =>
        run(async () => setuser((await register({ username, email, password })).user))

    const handlelogout = () =>
        run(async () => {
            await logout()
            setuser(null)
        })

    return { user, loading, error, handleregister, handlelogin, handlelogout }
}
