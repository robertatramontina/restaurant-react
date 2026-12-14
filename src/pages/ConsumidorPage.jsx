
import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";
import MenuItem from "../components/MenuItem";

export default function ConsumidorPage() {

    const { user } = useAuth();
    const [menu, setMenu] = useState([]);
    const [selectedItems, setSelectedItems] = useState([]);

    async function loadMenu() {
        try {
            const response = await fetch("http://localhost:3000/menu");

            if (!response.ok) {
                throw new Error("Erro ao carregar o menu");
            }

            const data = await response.json();
            setMenu(data);

        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        loadMenu();
    }, []);

    function handleIncrease(item) {

    setSelectedItems(previous => {

        const existingItem = previous.find(
            selected => selected.id === item.id
        );

        if (existingItem) {

            return previous.map(selected =>
                selected.id === item.id
                    ? { ...selected, quantity: selected.quantity + 1 }
                    : selected
            );

        }

        return [...previous, { ...item, quantity: 1 }];

    });
}

function handleDecrease(item) {

    setSelectedItems(previous =>

        previous.map(selected =>
            selected.id === item.id
                ? { ...selected, quantity: selected.quantity - 1 }
                : selected
        ).filter(selected => selected.quantity > 0)

    );
}

    async function handleOrder() {

    if (selectedItems.length === 0) {
        alert("Selecione pelo menos um prato!");
        return;
    }

    const order = {
        userId: user.id,
        customerName: user.name,
        items: selectedItems
    };

    try {
        const response = await fetch("http://localhost:3000/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(order)
        });

        const data = await response.json();

        alert(data.message);

        if (response.ok) {
            setSelectedItems([]);
        }

    } catch (error) {
        console.error(error);
        alert("Erro ao enviar o pedido!");
    }
}

    return (
        <div className="container py-5">

            <h2>Menu Bella Tavola</h2>
            <p>Escolha os seus pratos.</p>

            <div className="row g-3">

                {["entrada", "prato principal", "sobremesa"].map(category => (

                    <div className="col-md-4" key={category}>

                        <div className="card h-100">

                            <div className="card-header restaurant-navbar text-capitalize">
                                {category}
                            </div>

                            <ul className="list-group list-group-flush">

                                {menu
                                    .filter(item => item.category === category)
                                    .map(item => (

                                        <MenuItem
                                            key={item.id}
                                            item={item}
                                            quantity={
                                                selectedItems.find(
                                                    selected => selected.id === item.id
                                                )?.quantity ?? 0
                                            }
                                            onIncrease={handleIncrease}
                                            onDecrease={handleDecrease}
                                        />

                                    ))
                                }

                            </ul>

                        </div>

                    </div>

                ))}

            </div>

            <hr className="my-5" />

            <h3>O seu pedido</h3>

            {selectedItems.length === 0 ? (

                <p>Nenhum prato selecionado.</p>

            ) : (

                <ul className="list-group">

                    {selectedItems.map(item => (

                        <li
                            className="list-group-item d-flex justify-content-between"
                            key={item.id}
                        >
                            <span>{item.name}</span>
                            <strong>× {item.quantity}</strong>
                        </li>

                    ))}

                </ul>

            )}

            <p className="mt-3">
                Total de pratos: {
                    selectedItems.reduce(
                        (total, item) => total + item.quantity, 0
                    )
                }
            </p>

            <button
                className="btn restaurant-button"
                onClick={handleOrder}
                disabled={selectedItems.length === 0}
            >
                Confirmar pedido
            </button>

        </div>
    );
}