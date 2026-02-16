import { useState } from "react"
import styles from "./Login.module.css"

export const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    function handleSubmit(e) {
        e.preventDefault()
        console.log({
            email: email,
            password: password
        });  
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
                <a href="#">Esqueci minha senha</a>
            </form>
        </div>
    </section>
  )
}
