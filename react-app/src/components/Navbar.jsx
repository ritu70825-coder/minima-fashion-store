
function Navbar() {
  return (
   <nav className="navbar">
     <h2 className="logo">MINIMA</h2>

      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/shop.html">Shop</a></li>
        <li><a href="/about.html">About</a></li>
        <li><a href="/contact.html">Contact</a></li>
      </ul>

      <button>Cart (0)</button>
    </nav>
  )
}

export default Navbar
