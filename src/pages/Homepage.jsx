import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Homepage() {

    const { user } = useAuth();

    return (
        <>
            <section className="restaurant-hero">

                <p className="hero-subtitle">
                    TRADIZIONE E PASSIONE
                </p>

                <h1>Bella Tavola</h1>

                <p>O verdadeiro sabor de Itália</p>

                {(!user || user.role === "consumidor") && (
                    <Link
                        className="btn restaurant-gold-button"
                        to={user ? "/consumidor" : "/login"}
                    >
                        Descobrir o menu
                    </Link>
                )}

            </section>

            <section className="container py-5 text-center">

                <h2>Uma experiência italiana</h2>

                <p>
                    Ingredientes selecionados, receitas tradicionais
                    e paixão pela gastronomia.
                </p>

                <div className="row g-4 mt-3">

                    <div className="col-md-4">
                        <img
                            src="/images/entradas.jpg"
                            className="category-image"
                            alt="Entradas"
                        />
                        <h3 className="mt-3">Entradas</h3>
                    </div>

                    <div className="col-md-4">
                        <img
                            src="/images/pratos.jpg"
                            className="category-image"
                            alt="Pratos principais"
                        />
                        <h3 className="mt-3">Pratos principais</h3>
                    </div>

                    <div className="col-md-4">
                        <img
                            src="/images/sobremesas.jpg"
                            className="category-image"
                            alt="Sobremesas"
                        />
                        <h3 className="mt-3">Sobremesas</h3>
                    </div>

                </div>

            </section>
        </>
    );
}