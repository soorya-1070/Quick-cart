import ProductCard from "./ProductCard";

function ProductList({ products, addToCart }) {
  return (
    <div style={{
      display:"grid",
      gridTemplateColumns:"repeat(3,1fr)",
      gap:"20px",
      padding:"20px"
    }}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
}

export default ProductList;