import { Header } from "../components/Header"
import { Sidebar } from "../components/Sidebar"
import styles from "./Dashboard.module.css"
import "./dashboard.css"

export const Dashboard = () => {
  return (
    <div className={styles.dashboard}>
        <Header />
        <Sidebar />
        <main className={styles.content}>
            <h1>Conteúdo principal aqui</h1>
        </main>    
    </div>
  )
}
