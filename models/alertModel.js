const { getDB } = require("../utils/db-connect.js");
const getAlertsCollection = () => getDB().collection("alerts");
module.exports = { getAlertsCollection };
