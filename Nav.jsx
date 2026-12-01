import { Link } from "react-router-dom";
function Nav() {
    return (
        <nav>
          <Link to="/" style={{ marginRight: "20px" }}>Home</Link>
          <Link to="/movie" style={{ marginRight: "20px" }}>Movie</Link>
          <Link to="/cart">🛒 Cart</Link>
        </nav>
    );
}
export default Nav;