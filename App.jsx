import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Details from "./components/Details";
import Cart from "./components/Cart";
import Login from "./components/Login";
import Nav from "./components/Nav";
import "antd/dist/reset.css";
import "./App.css";
import {AppProvider} from "./components/AppContext";
function App() {
    return (
        <AppProvider>
        <BrowserRouter>
             <Nav />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/movie" element={<Home />} />
                <Route path="/movie/:id" element={<Details />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/login" element={<Login />}/>
            </Routes>
        </BrowserRouter>
        </AppProvider>
    );
}

export default App;