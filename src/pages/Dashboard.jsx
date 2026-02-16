import { GridProducts } from "../components/GridProducts"
import { Header } from "../components/Header"
import { Sidebar } from "../components/Sidebar"
import styles from "./Dashboard.module.css"


export const Dashboard = () => {
  return (
    <div className={styles.dashboard}>
        <Header />
        <Sidebar />
        <main className={styles.content}>
            <h2>Produtos</h2>
            <GridProducts />
        </main>    
    </div>
  )
}
