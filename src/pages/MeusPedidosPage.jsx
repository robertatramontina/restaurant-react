import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import OrderProgress from "../components/OrderProgress";

export default function MeusPedidosPage() {

    const { user } = useAuth();
    const [orders, setOrders] = useState([]);

    async function loadOrders() {

        try {
            const response = await fetch(
                `http://localhost:3000/orders/user/${user.id}`
            );

            if (!response.ok) {
                throw new Error("Erro ao carregar pedidos");
            }

            const data = await response.json();
            setOrders(data);

        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {

        loadOrders();

        const interval = setInterval(() => {
            loadOrders();
        }, 5000);

        return () => clearInterval(interval);

    }, []);

    return (
        <div className="container py-5">

            <h2>Os meus pedidos</h2>
            <p>Acompanhe o estado dos seus pedidos.</p>

            <button
                className="btn restaurant-button mb-4"
                onClick={loadOrders}
            >
                Atualizar pedidos
            </button>

            {orders.length === 0 && (
                <p>Ainda não efetuou nenhum pedido.</p>
            )}

            {orders.map(order => (

                <div className="card mb-3" key={order.id}>

                    <div className="card-header restaurant-navbar">
                        Pedido #{order.id}
                    </div>

                    <div className="card-body">

                        <ul className="list-unstyled">

                            {order.items.map(item => (
                                <li key={item.id}>
                                    <strong>{item.quantity} × </strong>
                                    {item.name}
                                </li>
                            ))}

                        </ul>

                        <OrderProgress status={order.status} />
                    </div>

                </div>

            ))}

        </div>
    );
}