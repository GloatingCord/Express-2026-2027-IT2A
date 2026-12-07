// Core
const express = require("express");

// App-Imports
const { createConnection } = require("./database/database");
const {
	lookUpAllUsers,
	insertUserIntoDatabase,
} = require("./database/services");
// Express setup
const app = express();
const port = 3000;

// View engine and layouts
app.set("view engine", "ejs");

// Json and form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes

app.get("/", async (req, res) => {
	const connection = await createConnection();

	const userInput = "123";

	lookUpAllUsers(connection, userInput);
	return res.render("index");
});

app.get("/signup", async (req, res) => {
	res.render("signup");
});

app.post("/signup", async (req, res) => {
	const connection = await createConnection();
	const variabel = req.body;

	await insertUserIntoDatabase(
		connection,
		variabel.username,
		variabel.password
	);
	res.redirect("/signup");
});

app.listen(port, () => {
	console.log(`Example app listening on port ${port}`);
});
