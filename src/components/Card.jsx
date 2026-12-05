import { Card as AntCard } from "antd";
import { useNavigate } from "react-router-dom";
function Card({ id, name, price, image, bookNow }) {
    const navigate = useNavigate();
    return (
        <AntCard
            hoverable
            cover={
                <img
                    alt={name}
                    src={image}
                    style={{ height: "300px", objectFit: "cover" }}
                />
            }
        >
            <h3>{name}</h3>
            <p>₹{price}</p>
            <button onClick={() => navigate(`/movie/${id}`)}>
                {bookNow}
            </button>
        </AntCard>
    );
}
export default Card;