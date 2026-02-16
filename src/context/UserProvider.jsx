import { useState } from "react"
import { UserContext } from "./UserContext"
import { useNavigate } from "react-router-dom"

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const navigate = useNavigate()

    const login = (userData) => {
        setUser(userData)
    }

    const logout = () => {
        setUser(null)
        navigate("/")
    }
  return (
    <UserContext.Provider value={{ user, login, logout }}>
        { children }
    </UserContext.Provider>
  )
}
