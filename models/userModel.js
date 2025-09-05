const { getDB } = require("../utils/db-connect.js");
const getUsersCollection = () => getDB().collection("users");
module.exports = { getUsersCollection };

