import { createContext, useState, useEffect } from "react";
export const AppContext = createContext();
export function AppProvider({ children }) {
    const [cart, setCart] = useState(() => {
        return JSON.parse(localStorage.getItem("Cart")) || [];
    });
    const [isLoggedIn, setIsLoggedIn] = useState(() => {
        return localStorage.getItem("isLoggedIn") === "true";
    });
    useEffect(() => {
        localStorage.setItem("Cart", JSON.stringify(cart));
    }, [cart]);
    useEffect(() => {
        localStorage.setItem("isLoggedIn", String(isLoggedIn));
    }, [isLoggedIn]);
    return (
        <AppContext.Provider
            value={{
                cart,
                setCart,
                isLoggedIn,
                setIsLoggedIn
            }}
        >
            {children}
        </AppContext.Provider>
    );
}