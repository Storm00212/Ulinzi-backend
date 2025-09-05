const { getDB } = require("../utils/db-connect.js");
const getMapsCollection = () => getDB().collection("maps");
module.exports = { getMapsCollection };
