import { useEffect, useRef, useState } from "react";
import axios from "axios";
import "./App.css";


export default function SearchBar({ setProducts }) {
    const inputRef = useRef(null);
    const [loading, setLoading] = useState(false);
    const [query, setQuery] = useState("");

    useEffect(() => {
        inputRef.current.focus();
    }, []);

    const fetchSearch = async () => {
        setLoading(true);
        const res = await axios.get(`https://dummyjson.com/products/search?q=${query}`);

        setProducts(res.data.products);
        setLoading(false);
    };



    return (
        <div className="search">
            <input
                ref={inputRef}
                type="text"
                value={query}
                placeholder="Search products..."
                onChange={e => {
                    setQuery(e.target.value);
                    fetchSearch();
                }

                }
            />
            {loading && <span className="spinner">Searching...</span>}
        </div>
    );
}