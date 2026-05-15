import express from "express";
import logger from "./middlewares/logger.js";
import normalizeName from "./middlewares/normalizeName.js";
import checkAuth from "./middlewares/check.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);

const users = [
    { name: "Alice", email: "alice@gmail.com", role: "user" },
    { name: "Bob", email: "bob@gmail.com", role: "admin" }
];


app.get('/', (req, res) => {
    res.send('Hello Express!');
});


app.get('/users', (req, res) => {
    res.json(users)
});

app.post("/users", normalizeName, (req, res) => {
    const { name, email, role } = req.body;
    const newUser = {
        name,
        email,
        role
    }

    users.push(newUser);

    res.status(201).json({
        message: "User added",
        user: newUser
    });
});

app.delete('/users/:email', checkAuth, (req, res) => {
    const email = req.params.email;
    const index = users.findIndex((user) => user.email.toLocaleLowerCase() === email.toLocaleLowerCase());

    users.splice(index, 1);

    res.json({
        message: "User deleted",
        userDelete: email
    });
});

app.get('/me', (req, res) => {
    let role = req.headers['x-user-role'];

    if (!role) {
        role = 'guest';
    }

    res.json({
        "my role": role
    });
});


app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
})