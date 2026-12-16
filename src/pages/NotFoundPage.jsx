import { Link } from "react-router-dom";

export default function NotFoundPage() {
    return (
        <div className="container text-center py-5">
            <h1 className="display-1 fw-bold">404</h1>

            <h2>Página não encontrada</h2>

            <p>A página que procura não existe.</p>

            <Link to="/" className="btn btn-outline-success">
                Voltar à página inicial
            </Link>
        </div>
    );
}