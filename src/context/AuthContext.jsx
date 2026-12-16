import { createContext, useContext, useState } from "react";


//1. criar o contexto
export const AuthContext = createContext(null);


//2.criar o componente provider
export const AuthProvider = ({ children }) => {

    //recupera o utilizador, se tiver no localstorage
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

    //disponibiliza os dados e funções do contexto
    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

//3. criar o hook personalizado
export function useAuth() {
    return useContext(AuthContext);
}