import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "./AppContext";
function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const { setIsLoggedIn } = useContext(AppContext);
    const navigate = useNavigate();
    const handleLogin = (e) => {
        e.preventDefault();
        if (username === "selvi" && password === "tuna@1234") {
            console.log("LOGIN SUCCESS");
            setIsLoggedIn(true);
            navigate("/cart");
        } else {
            alert("Invalid username or password");
        }
    };
    return (
        <div>
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <input
                    type="text"
                    placeholder="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                <br /><br />
                <input
                    type="password"
                    placeholder="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <br /><br />
                <button type="submit">Login</button>
            </form>
        </div>
    );
}
export default Login;
