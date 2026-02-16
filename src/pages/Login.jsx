import { useContext, useState } from "react"
import styles from "./Login.module.css"
import { useNavigate } from "react-router-dom"
import { UserContext } from "../context/UserContext"

const users = [
    { 
        id: "1",
        username: "Adriel Teles",
        email: "adrielt00@yahoo.com.br",
        password: "123456"
    }
]

export const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const navigate = useNavigate()
    const { login } = useContext(UserContext)

    function handleSubmit(e) {
        e.preventDefault()
        
        if (email && password) {
            const user = users.find(u => u.email === email && u.password === password)
            if (user) {
                //usuário encontrado, faz redirecte para o dashboard
                navigate("/dashboard")
                login(user)
            } else {
                setError("Email ou senha incorretos")
            }
        }
    }

  return (
    <section className={styles.login}>
        <div className={styles.card}>
            <h1 className={styles.h1}>Entrar</h1>
            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.inputs}>
                    <label htmlFor="email">Email</label>
                    <input 
                        type="text" 
                        id="email" 
                        name="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="password">Senha</label>
                    <input 
                        type="password" 
                        id="password" 
                        name="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <button>Entrar</button>
                {error && <p style={{ color: "#EF4444" }}>{error}</p> }
                <a href="#">Esqueci minha senha</a>
            </form>
        </div>
    </section>
  )
}
