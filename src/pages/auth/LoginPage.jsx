import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {

    const navigate = useNavigate();
    const { login } = useAuth();

    async function handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.target);
        const credentials = Object.fromEntries(formData.entries());

        const loggedUser = await login(credentials);

        if (loggedUser) {

            if (loggedUser.role === "gestor") {
                navigate("/gestor");

            } else if (loggedUser.role === "consumidor") {
                navigate("/consumidor");

            } else if (loggedUser.role === "cozinha") {
                navigate("/cozinha");

            } else {
                navigate("/");
            }

        } else {
            alert("Credenciais inválidas ou erro de comunicação!");
        }
    }

    return (
        <div className="container py-5">

            <h2>Login</h2>

            <form onSubmit={handleSubmit}>

                <div className="mb-3">
                    <label>Email</label>
                    <input type="email" name="email"
                        className="form-control" required />
                </div>

                <div className="mb-3">
                    <label>Password</label>
                    <input type="password" name="password"
                        className="form-control" required />
                </div>

                <button type="submit" className="btn restaurant-button">
                    Entrar
                </button>

            </form>
        </div>
    );
}