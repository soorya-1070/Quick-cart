function Header({ cartCount }) {
  return (
    <header style={{display:"flex",justifyContent:"space-between",padding:"20px"}}>
      <h1>🛒 QuickCart</h1>
      <h2>Cart: {cartCount}</h2>
    </header>
  );
}

export default Header;