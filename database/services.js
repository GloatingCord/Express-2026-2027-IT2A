async function lookUpAllUsers(connection, username, id) {
	const results = await connection.query(
		`SELECT * FROM user WHERE username = ? AND id = ?`,
		[username, id]
	);
}
/** My database function!
 * @param {string} username
 *  */
async function insertUserIntoDatabase(connection, username, password) {
	const results = await connection.query(
		`INSERT INTO user (username, password) VALUES (?, ?)`,
		[username, password]
	);

	return results;
}
module.exports = { lookUpAllUsers, insertUserIntoDatabase };
