async function lookUpAllUsers(connection) {
	const results = await connection.query("SELECT * FROM user");
	console.log(results);
}

module.exports = { lookUpAllUsers };
