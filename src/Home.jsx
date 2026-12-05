import axios from "axios";
import { useState, useEffect } from "react";
import Card from "./components/Card";
function Home() {
    const [movies, setmovies] = useState([]);
    useEffect(() => {
        axios
            .get("https://backend-crud-one.vercel.app/product")
            .then((Response) => {
                setmovies(Response.data);
            });
    }, []);
    return (
        <div>
            <h1> Movies</h1>
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "20px",
                    padding: "20px"
                }}
            >
                {movies.map((movie) => (
                    <Card
                        key={movie._id}
                        id={movie._id}
                        name={movie.name}
                        price={movie.ticketprice}
                        image={movie.image}
                        bookNow="Book Now"
                    />
                ))}
            </div>
        </div>
    );
}
export default Home