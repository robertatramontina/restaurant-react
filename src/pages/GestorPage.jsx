import { useState, useEffect } from "react";
import MenuCategory from "../components/MenuCategory";

export default function GestorPage() {

    const [menu, setMenu] = useState([]);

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

    async function handleSubmit(event) {

        event.preventDefault();

        const formData = new FormData(event.target);
        const item = Object.fromEntries(formData.entries());

        try {
            const response = await fetch("http://localhost:3000/menu", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(item)
            });

            const data = await response.json();

            alert(data.message);

            if (response.ok) {
            event.target.reset();
            loadMenu();
            }

        } catch (error) {
            console.error(error);
            alert("Erro na comunicação com o servidor!");
        }
    }

    return (
        <div className="container py-5">

            <h2>Gestão do Restaurante</h2>

            <hr />

            <h3>Inserir prato</h3>

            <form onSubmit={handleSubmit}>

                <div className="mb-3">
                    <label>Nome do prato</label>
                    <input
                        type="text"
                        name="name"
                        className="form-control"
                        required
                    />
                </div>

                <div className="mb-3">
                    <label>Categoria</label>

                    <select
                        name="category"
                        className="form-select"
                        required
                    >
                        <option value="">Selecione a categoria</option>
                        <option value="entrada">Entrada</option>
                        <option value="prato principal">Prato principal</option>
                        <option value="sobremesa">Sobremesa</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="btn restaurant-button"
                >
                    Inserir prato
                </button>

            </form>
            <hr className="my-5" />

        <h3>Menu atual</h3>

            <div className="row g-3">

                {["entrada", "prato principal", "sobremesa"].map(category => (

                    <MenuCategory
                        key={category}
                        category={category}
                        items={menu.filter(item => item.category === category)}
                    />

                ))}

            </div>

        </div>
    );
}