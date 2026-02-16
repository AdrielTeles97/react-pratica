import styles from "./Login.module.css"

export const Login = () => {
  return (
    <section className={styles.login}>
        <div className={styles.card}>
            <h1 className={styles.h1}>Entrar</h1>
            <form className={styles.form}>
                <div className={styles.inputs}>
                    <label htmlFor="email">Email</label>
                    <input type="text" id="email" name="email" />
                </div>
                <div>
                    <label htmlFor="password">Senha</label>
                    <input type="password" id="password" name="password" />
                </div>
                <button>Entrar</button>
                <a href="#">Esqueci minha senha</a>
            </form>
        </div>

    </section>
  )
}
