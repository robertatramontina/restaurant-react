import { createContext, useContext, useState } from "react";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(() =>
        JSON.parse(localStorage.getItem("user") ?? "null")
    );

    const login = async (credentials) => {
        try {
            const response = await fetch("http://localhost:3000/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(credentials)
            });

            if (!response.ok) {
                console.log("Status:", response.status);
                console.log("Resposta:", await response.text());
                return false;
}

            const data = await response.json();

            setUser(data);
            localStorage.setItem("user", JSON.stringify(data));

            return data;

        } catch (error) {
            console.error("Erro no login:", error);
            return false;
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);