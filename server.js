require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use((req, res, next) => {
	console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
	next();
});

app.get('/', (req, res) => {
    res.send("My Week 2 API!");
	// res.sendFile(path.join(__dirname, 'views/index.html')); // Test
});

app.post('/user', (req, res) => {
	const { name, email } = req.body;
	if (!name || !email) return res.status(400).send('Either name or email is missing');
	res.status(201).send(`Hello, ${name}!`);
});

app.get('/user/:id', (req, res) => {
    const { id } = req.params;
	res.send(`User ${id} profile`);
});

app.listen(PORT, () => {
	console.log(`Server listening on port ${PORT}`);
});
