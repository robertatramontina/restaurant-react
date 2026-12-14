import OrderCounter from "../components/OrderCounter";
import OrderCard from "../components/OrderCard";
import { useState, useEffect } from "react";

export default function CozinhaPage() {

    const [orders, setOrders] = useState([]);

    async function loadOrders() {
        try {
            const response = await fetch(
                "http://localhost:3000/orders"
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
    }, []);

    async function updateStatus(id, status) {

        try {
            const response = await fetch(
                `http://localhost:3000/orders/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ status })
                }
            );

            const data = await response.json();

            if (response.ok) {
                loadOrders();
            } else {
                alert(data.message);
            }

        } catch (error) {
            console.error(error);
            alert("Erro ao atualizar o pedido!");
        }
    }

    const pendingOrders = orders.filter(
        order => order.status === "pendente"
    ).length;

    const cookingOrders = orders.filter(
        order => order.status === "em confecção"
    ).length;

    const deliveredOrders = orders.filter(
        order => order.status === "entregue"
    ).length;

    return (
        <div className="container py-5">

            <h2>Cozinha</h2>
            <p>Gestão dos pedidos dos clientes.</p>

            <div className="row g-3 mb-4">

                <OrderCounter
                    title="Pendentes"
                    count={pendingOrders}
                />

                <OrderCounter
                    title="Em confecção"
                    count={cookingOrders}
                />

                <OrderCounter
                    title="Entregues"
                    count={deliveredOrders}
                />

            </div>

            <button
                className="btn restaurant-button mb-4"
                onClick={loadOrders}
            >
                Atualizar pedidos
            </button>

            {orders.length === 0 && (
                <p>Não existem pedidos registados.</p>
            )}

            {orders.map(order => (
                <OrderCard
                    key={order.id}
                    order={order}
                    onUpdateStatus={updateStatus}
                />
            ))}

        </div>
    );
}