import { useContext } from "react"
import { UserContext } from "../context/UserContext"
import styles from "./Header.module.css"

export const Header = () => {
    const { user, logout } = useContext(UserContext)
  return (
    <header className={styles.header}>
        <p>Bem vindo, {user?.username}</p>
        <div className={styles.btn}>
            <button onClick={logout}>Sair</button>
        </div>
    </header>
  )
}
