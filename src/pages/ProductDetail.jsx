import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import styles from "./ProductDetail.module.css"

export const ProductDetail = () => {
    const [produto, setProduto] = useState(null)
    const { id } = useParams()
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const url = `https://fakestoreapi.com/products/${id}`
                const response = await fetch(url)
                const json = await response.json()
                console.log(json);
                
                setProduto(json)
            } catch (err) {
                console.log("Erro ao buscar produto")    
            }
        }
        fetchProduct()
    }, [id])

    if (!produto) return null
    
  return (
    <div className={styles.productDetail}>
        <div className={styles.sideLeft}>
            <h3>{produto.title}</h3>
            <img 
                src={produto.image} 
                alt={produto.title} 
            />
        </div>
        <div className={styles.sideRight}>
            <p>{produto.description}</p>
            <span>R$ {produto.price.toFixed(2)}</span>
        </div>
    </div>
  )
}
