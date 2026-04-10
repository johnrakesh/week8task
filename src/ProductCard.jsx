
export default function ProductCard({ product}) {
  return (
    <div className="card">
      <img src={product.thumbnail} alt={product.title} />
      <h3>{product.title}</h3>
      <p>₹{product.price}</p>
      <p>{product.rating}</p>
      <span className="category">{product.category}</span>
    </div>
  );
}
``