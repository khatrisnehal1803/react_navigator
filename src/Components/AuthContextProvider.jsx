import { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext";

// eslint-disable-next-line react/prop-types
// eslint-disable-next-line react/prop-types
export function AuthContextProvider({ children }) {

    const [token, settoken] = useState(null);

    useEffect(() => {
        const savedToken = localStorage.getItem('token');
        if (savedToken) {
            settoken(savedToken);
        }
    }, []);

    const handleLogin = (value) => {
        settoken(value);
    };



    return <AuthContext.Provider value={{ token, handleLogin }}>
        {children}
    </AuthContext.Provider>;

}
