import { useEffect, useState } from 'react'
import styles from './Grid.module.css'
import { Link } from 'react-router-dom'

export const GridProducts = () => {
    const [produtos, setProdutos] = useState(null)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const getProducts = async () => {
            try {
                setLoading(true)
                const url = `https://fakestoreapi.com/products`
                const response = await fetch(url)
                const json = await response.json()
                setProdutos(json)
                console.log(json)
            } catch (err) {
                setError('Erro ao buscar produtos', err)
            } finally {
                setLoading(false)
            }
        }
        getProducts()
    }, [])


    if (!produtos) return null

    return (
        <div className={styles.gridProducts}>
            {produtos.map(product => (
                <div key={product.id}>
                    <img 
                        src={product.image} 
                        alt={product.title} 
                    />
                    <h3>{product.title}</h3>
                    <span>R$ {product.price.toFixed(2)}</span>
                    <Link className={styles.link} to={`./produto/${product.id}`}>Ver detalhes</Link>
                </div>
            ))}    
        </div>
    )
}
