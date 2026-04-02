function Cart({ cart }) {

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div style={{padding:"20px"}}>
      <h2>Cart Items</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        cart.map((item, index) => (
          <div key={index}>
            {item.name} - ${item.price}
          </div>
        ))
      )}

      <h3>Total: ${totalPrice}</h3>
    </div>
  );
}

export default Cart;