import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";

import FrontOffice from "./components/layouts/FrontOffice.jsx";
import Homepage from "./pages/Homepage.jsx";
import LoginPage from "./pages/auth/LoginPage.jsx";
import Signup from "./pages/auth/SignUp.jsx";
import { AuthContext, AuthProvider } from "./context/AuthContext.jsx";
import GestorPage from "./pages/GestorPage";
import ConsumidorPage from "./pages/ConsumidorPage";
import CozinhaPage from "./pages/CozinhaPage";
import ProtectedRoute from "./components/layouts/ProtectedRoute";
import MeusPedidosPage from "./pages/MeusPedidosPage";
import NotFoundPage from "./pages/NotFoundPage";

const routes = createBrowserRouter([
    {
        path: "/",
        element: <FrontOffice />,
        children: [
            { index: true, element: <Homepage /> },
            { path: "login", element: <LoginPage /> },
            { path: "signup", element: <Signup /> },
            //* qualquer caminho que não corresponda às rotas
            { path: "*", element: <NotFoundPage /> },

            {
                element: <ProtectedRoute allowedRoles={["gestor"]} />,
                children: [
                    { path: "gestor", element: <GestorPage /> }
                ]
            },

            {
                element: <ProtectedRoute allowedRoles={["consumidor"]} />,
                children: [
                    { path: "consumidor", element: <ConsumidorPage /> },
                    { path: "meus-pedidos", element: <MeusPedidosPage /> }
                ]
            },

            {
                element: <ProtectedRoute allowedRoles={["gestor", "cozinha"]} />,
                children: [
                    { path: "cozinha", element: <CozinhaPage /> }
                ]
            },

            
        ]
    }
]);

export default function App() {

    return (
        <AuthProvider>
            <RouterProvider router={routes} />
        </AuthProvider>
    );
    
}