import { useEffect, useState } from "react";
import ProductCard from "./ProductCard.jsx";
import axios from "axios";
import "./App.css";
import SearchBar from "./SearchBar.jsx";


export default function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const [error, setError] = useState(false);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await axios.get(
                "https://dummyjson.com/products?limit=20"
            );
            setTimeout(() => {
                setProducts(response.data.products);
                setLoading(false);
            }, 1000);
           
        } catch (err) {
            console.log("catch block executed");
            setError(true);
            setLoading(false);
        }

    }
    useEffect(() => {
        fetchProducts();
    }, []);
console.log(error);

    if (error) {
        return (
            <div>
                <p>Failed to Fetch Data...</p>
                <button onClick={fetchProducts}>Retry</button>
            </div>
        );
    }


  

    return (
        <div>
            {
                loading && (
                    <div className="loading-overlay">
                        <div className="spinner"></div>
                        <div>Loading Data...</div>
                    </div>
                )
            }

            <div>
                <SearchBar
                setProducts={setProducts} />
            </div>

            <div className="card">
                {products.map(product => (
                    <ProductCard
                        product={product}
                    />
                ))}
            </div>

        </div>

    )
}