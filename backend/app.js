const fs = require("fs");
const path = require("path");

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

const usersFile = path.join(__dirname, "data", "users.json");
const menuFile = path.join(__dirname, "data", "menu.json");
const ordersFile = path.join(__dirname, "data", "orders.json");

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "API do restaurante a funcionar!" });
});

app.post("/signup", (req, res) => {

    const { name, email, password } = req.body;

    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string" ||
        !name.trim() ||
        !email.trim() ||
        !password.trim()
    ) {
        return res.status(400).json({
            message: "Preencha todos os campos!"
        });
    }

    if (name.trim().length < 3) {
        return res.status(400).json({
            message: "O nome deve ter pelo menos 3 caracteres!"
        });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
        return res.status(400).json({
            message: "Email inválido!"
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            message: "A password deve ter pelo menos 8 caracteres!"
        });
    }

    const users = JSON.parse(fs.readFileSync(usersFile, "utf8"));

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        return res.status(409).json({
            message: "Email já registado!"
        });
    }

    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        role: "consumidor"
    };

    users.push(newUser);

    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));

    res.status(201).json({
        message: "Utilizador registado com sucesso!"
    });
});

app.post("/login", (req, res) => {

    const { email, password } = req.body;

    const users = JSON.parse(fs.readFileSync(usersFile, "utf8"));

    const user = users.find(user =>
        user.email === email && user.password === password
    );

    if (!user) {
        return res.status(401).json({
            message: "Credenciais inválidas!"
        });
    }

    res.json({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
    });
});

app.get("/menu", (req, res) => {

    const menu = JSON.parse(
        fs.readFileSync(menuFile, "utf8")
    );

    res.json(menu);
});

app.post("/menu", (req, res) => {

    const { name, category } = req.body;

    if (
        typeof name !== "string" ||
        typeof category !== "string" ||
        !name.trim() ||
        !category.trim()
    ) {
        return res.status(400).json({
            message: "Preencha todos os campos!"
        });
    }

    if (name.trim().length < 3) {
        return res.status(400).json({
            message: "O nome do prato deve ter pelo menos 3 caracteres!"
        });
    }

    const validCategories = [
        "entrada",
        "prato principal",
        "sobremesa"
    ];

    if (!validCategories.includes(category)) {
        return res.status(400).json({
            message: "Categoria inválida!"
        });
    }

    const menu = JSON.parse(
        fs.readFileSync(menuFile, "utf8")
    );

    const existingItem = menu.find(item =>
    item.name.trim().toLowerCase() === name.trim().toLowerCase()
);

    if (existingItem) {
        return res.status(409).json({
            message: "Este prato já existe no menu!"
        });
    }

    const newItem = {
        id: Date.now(),
        name: name.trim(),
        category: category
    };

    menu.push(newItem);

    fs.writeFileSync(menuFile, JSON.stringify(menu, null, 2));

    res.status(201).json({
        message: "Prato inserido com sucesso!"
    });
});

// valida e recebe pedidos
app.post("/orders", (req, res) => {

    const { userId, items } = req.body;

    if (
        !Number.isInteger(userId) ||
        !Array.isArray(items) ||
        items.length === 0
    ) {
        return res.status(400).json({
            message: "Pedido inválido!"
        });
    }

    const users = JSON.parse(
        fs.readFileSync(usersFile, "utf8")
    );

    const user = users.find(user => user.id === userId);

    if (!user) {
        return res.status(404).json({
            message: "Utilizador não encontrado!"
        });
    }

    if (user.role !== "consumidor") {
        return res.status(403).json({
            message: "Apenas consumidores podem efetuar pedidos!"
        });
    }

    const menu = JSON.parse(
        fs.readFileSync(menuFile, "utf8")
    );

    const validItems = [];

    for (const item of items) {

        const menuItem = menu.find(
            product => product.id === item?.id
        );

        if (!menuItem) {
            return res.status(400).json({
                message: "O pedido contém pratos inválidos!"
            });
        }

        if (
            !Number.isInteger(item.quantity) ||
            item.quantity <= 0
        ) {
            return res.status(400).json({
                message: "Quantidade inválida!"
            });
        }

        const existingItem = validItems.find(
            product => product.id === menuItem.id
        );

        if (existingItem) {
            existingItem.quantity += item.quantity;
        } else {
            validItems.push({
                ...menuItem,
                quantity: item.quantity
            });
        }
    }

    const orders = JSON.parse(
        fs.readFileSync(ordersFile, "utf8")
    );

    const newOrder = {
        id: Date.now(),
        userId: user.id,
        customerName: user.name,
        items: validItems,
        status: "pendente"
    };

    orders.push(newOrder);

    fs.writeFileSync(
        ordersFile,
        JSON.stringify(orders, null, 2)
    );

    res.status(201).json({
        message: "Pedido efetuado com sucesso!"
    });
});

app.get("/orders", (req, res) => {

    const orders = JSON.parse(
        fs.readFileSync(ordersFile, "utf8")
    );

    res.json(orders);
});

//validacao e atualizacao do estado do pedido
app.put("/orders/:id", (req, res) => {

    const id = Number(req.params.id);
    const { status } = req.body;

    const validStatuses = [
        "pendente",
        "em confecção",
        "entregue"
    ];

    if (!validStatuses.includes(status)) {
        return res.status(400).json({
            message: "Estado inválido!"
        });
    }

    const orders = JSON.parse(
        fs.readFileSync(ordersFile, "utf8")
    );

    const order = orders.find(item => item.id === id);

    if (!order) {
        return res.status(404).json({
            message: "Pedido não encontrado!"
        });
    }

    const currentStage = validStatuses.indexOf(order.status);
    const nextStage = validStatuses.indexOf(status);

    if (currentStage === -1 || nextStage !== currentStage + 1) {
        return res.status(400).json({
            message: "Transição de estado não permitida!"
        });
    }

    order.status = status;

    fs.writeFileSync(
        ordersFile,
        JSON.stringify(orders, null, 2)
    );

    res.json({
        message: "Estado atualizado com sucesso!"
    });
});

app.get("/orders/user/:userId", (req, res) => {

    const userId = Number(req.params.userId);

    const orders = JSON.parse(
        fs.readFileSync(ordersFile, "utf8")
    );

    const userOrders = orders.filter(
        order => order.userId === userId
    );

    res.json(userOrders);
});

app.listen(PORT, () => {
    console.log(`Servidor a correr em http://localhost:${PORT}`);
});