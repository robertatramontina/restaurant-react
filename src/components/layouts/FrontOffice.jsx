import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function FrontOffice() {

    const { user, logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/");
    }

    return (
        <>
            <nav className="navbar restaurant-navbar px-4">

                <Link className="navbar-brand restaurant-brand" to="/">
                    Bella Tavola
                </Link>

                <div className="d-flex align-items-center gap-3">

                    {user ? (
                        <>
                            <span>Olá, {user.name}</span>
                            {user.role === "gestor" && (
                            <Link className="btn restaurant-outline" to="/gestor">
                                Gestão do Menu
                            </Link>
                        )}

                        {(user.role === "gestor" || user.role === "cozinha") && (
                            <Link className="btn restaurant-outline" to="/cozinha">
                                Cozinha
                            </Link>
                        )}

                        {user.role === "consumidor" && (
                            <>
                                <Link
                                    to="/consumidor"
                                    className="btn restaurant-outline"
                                >
                                    Menu
                                </Link>

                                <Link
                                    to="/meus-pedidos"
                                    className="btn restaurant-outline"
                                >
                                    Os meus pedidos
                                </Link>
                            </>
                        )}

                            <button
                                className="btn restaurant-outline"
                                onClick={handleLogout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link className="btn restaurant-outline" to="/login">
                                Login
                            </Link>

                            <Link className="btn restaurant-outline" to="/signup">
                                Registar
                            </Link>
                        </>
                    )}

                </div>
            </nav>

            <main>
                <Outlet />
            </main>

            <footer className="restaurant-footer text-center p-3">
                Restaurante Bella Tavola
            </footer>
        </>
    );
}