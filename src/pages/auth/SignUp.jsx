import { useNavigate, Link } from "react-router-dom";

export default function Signup() {

    const navigate = useNavigate();

    async function handleSignup(event) {

        event.preventDefault();

        const formData = new FormData(event.target);
        const userData = Object.fromEntries(formData);

        try {
            const response = await fetch("http://localhost:3000/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userData)
            });

            const data = await response.json();

            alert(data.message);

            if (response.ok) {
                navigate("/login");
            }

        } catch (error) {
            console.error(error);
            alert("Erro ao registar utilizador!");
        }
    }

    return (
        <div className="container py-5">

            <h2 className="text-center mb-4">
                Registar utilizador
            </h2>

            <form onSubmit={handleSignup}>

                <div className="mb-3">
                    <label className="form-label">Nome</label>
                    <input
                        type="text"
                        name="name"
                        className="form-control"
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                        type="email"
                        name="email"
                        className="form-control"
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                        type="password"
                        name="password"
                        className="form-control"
                        minLength={8}
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="btn restaurant-button w-100"
                >
                    Registar
                </button>

                <p className="text-center mt-3">
                    Já tem uma conta?{" "}
                    <Link to="/login">Iniciar sessão</Link>
                </p>

            </form>

        </div>
    );
}