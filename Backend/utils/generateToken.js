const jwt = require("jsonwebtoken");

async function generateJWT(payload) {
    token = await jwt.sign({ payload }, process.env.JWT_SECRET);
    return token;
}

async function verifyJWT(token) {
    try {
        data = await jwt.verify(token, process.env.JWT_SECRET);
        return data;
    } catch (err) {
        return false;
    }
}

async function decodeJWT(token) {
    let decoded = await jwt.decode(token);
    return decoded;
}

module.exports = { generateJWT, verifyJWT, decodeJWT };