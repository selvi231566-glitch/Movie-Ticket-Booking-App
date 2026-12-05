import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "./AppContext";
function Cart() {
    const { cart, setCart, isLoggedIn } = useContext(AppContext);
    const navigate = useNavigate();
    useEffect(() => {
        if (!isLoggedIn) {
            navigate("/login");
        }
    }, [isLoggedIn, navigate]);
    const increaseQuantity = (id) => {
        const updatedCart = cart.map((movie) =>
            movie._id === id
                ? { ...movie, quantity: movie.quantity + 1 }
                : movie
        );
        setCart(updatedCart);
    };
    const decreaseQuantity = (id) => {
        const updatedCart = cart.map((movie) =>
            movie._id === id
                ? {
                    ...movie,
                    quantity: Math.max(1, movie.quantity - 1)
                }
                : movie
        );
        setCart(updatedCart);
    };
    const removeItem = (id) => {
        const updatedCart = cart.filter(
            (movie) => movie._id !== id
        );
        setCart(updatedCart);
    };
return (
    <>
        <h1>Cart Page</h1>
        <div className="cart-container">
            {cart.map((movie) => (
                <div className="cart-item" key={movie._id}>
                    <img
                        src={movie.image}
                        alt={movie.name}
                        style={{
                            width: "200px",
                            height: "250px",
                            objectFit: "contain"
                        }}
                    />
                    <h2>{movie.name}</h2>
                    <p>Ticket Price: ₹{movie.ticketprice}</p>
                    <p> Total Price: ₹{movie.ticketprice * movie.quantity} </p>
                    <p>Quantity: {movie.quantity}</p>
                    <button onClick={() => increaseQuantity(movie._id)}> +</button>
                    <button onClick={() => decreaseQuantity(movie._id)}> −</button>
                    <button onClick={() => removeItem(movie._id)}> Remove</button>
                </div>
            ))}
        </div>
    </>
);
}
export default Cart;