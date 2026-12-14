export default function OrderCard({ order, onUpdateStatus }) {

    function getStatusClass(status) {
        switch (status) {
            case "pendente":
                return "text-bg-warning";

            case "em confecção":
                return "text-bg-primary";

            case "entregue":
                return "text-bg-success";

            default:
                return "text-bg-secondary";
        }
    }

    return (
        <div className="card mb-3">

            <div className="card-header restaurant-navbar">
                Pedido #{order.id}
            </div>

            <div className="card-body">

                <h5>Cliente: {order.customerName}</h5>

                <p>
                    Estado:{" "}
                    <span className={`badge ${getStatusClass(order.status)}`}>
                        {order.status}
                    </span>
                </p>

                <ul className="list-unstyled">
                    {order.items.map(item => (
                        <li key={item.id}>
                            <strong>{item.quantity} × </strong>
                            {item.name}
                        </li>
                    ))}
                </ul>

                {order.status === "pendente" && (
                    <button
                        className="btn restaurant-button"
                        onClick={() =>
                            onUpdateStatus(order.id, "em confecção")
                        }
                    >
                        Iniciar confecção
                    </button>
                )}

                {order.status === "em confecção" && (
                    <button
                        className="btn restaurant-button"
                        onClick={() =>
                            onUpdateStatus(order.id, "entregue")
                        }
                    >
                        Marcar como entregue
                    </button>
                )}

                {order.status === "entregue" && (
                    <p className="text-success">
                        Pedido concluído!
                    </p>
                )}

            </div>

        </div>
    );
}