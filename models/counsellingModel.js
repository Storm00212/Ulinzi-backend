const { getDB } = require("../utils/db-connect.js");
const getCounsellingCollection = () => getDB().collection("counselling_sessions");
module.exports = { getCounsellingCollection };
