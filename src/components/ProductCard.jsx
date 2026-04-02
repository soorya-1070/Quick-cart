function ProductCard({ product, addToCart }) {
  return (
    <div style={{
      border:"1px solid #ddd",
      padding:"15px",
      borderRadius:"10px",
      textAlign:"center"
    }}>
      <img src={product.image} width="200" />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p><b>${product.price}</b></p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;