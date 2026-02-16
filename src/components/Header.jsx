import { useContext } from "react"
import { UserContext } from "../context/UserContext"

export const Header = () => {
    const { user } = useContext(UserContext)
  return (
    <header>
        <p>Bem vindo, {user?.username}</p>
    </header>
  )
}
