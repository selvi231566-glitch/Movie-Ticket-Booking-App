import axios from "axios";
import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppContext } from "./AppContext";
function Details() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const navigate = useNavigate();
    const { cart, setCart } = useContext(AppContext);
    const AddToCart = () => {
        const alreadyAdded = cart.find(
            (item) => item._id === movie._id
        );
        if (alreadyAdded) {
            alert("Movie is already added");
            return;
        }
        setCart([...cart, { ...movie, quantity: 1 }]);
        alert("Movie added to cart");
        navigate("/cart");
    };
    useEffect(() => {
        axios
            .get(`https://backend-crud-one.vercel.app/product/${id}`)
            .then((response) => {
                setMovie(response.data);
            })
            .catch((error) => {
                console.error("Error fetching movie:", error);
            });
    }, [id]);
    return (
        <>
            <div>
                <h1>Movie Details</h1>
                {movie && (
                    <div>
                        <img
                            src={movie.image}
                            alt={movie.name}
                            style={{
                                width: "300px",
                                height: "400px",
                                objectFit: "cover"
                            }}
                        />
                        <h2>{movie.name}</h2>
                        <p>Release Date: {movie.releasedate}</p>
                        <p>Director: {movie.director}</p>
                        <p>Budget: {movie.budget}</p>
                        <p>Ticket Price: ₹{movie.ticketprice}</p>npm
                        <p>{movie.description}</p>
                        <button onClick={() => alert("Successfully Booked")}>Book Now</button>
                        <button onClick={AddToCart}>Add To Cart </button>
                    </div>
                )}
            </div>
        </>
    );
}
export default Details;
