import { Outlet, useParams } from "react-router-dom"
import { GridProducts } from "../components/GridProducts"
import { Header } from "../components/Header"
import { Sidebar } from "../components/Sidebar"
import styles from "./Dashboard.module.css"


export const Dashboard = () => {
    const { id } = useParams()
  return (
    <div className={styles.dashboard}>
        <Header />
        <Sidebar />
        <main className={styles.content}>
            {id ? (
                <Outlet />
            ) : (
                <>
                    <h2>Produtos</h2>
                    <GridProducts />
                </>    
            )}  
        </main>    
    </div>
  )
}
