const port = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/nodegoat";
const COOKIE_SECRET = process.env.COOKIE_SECRET || "session_cookie_secret_key_here";
const CRYPTO_KEY = process.env.CRYPTO_KEY || "a_secure_key_for_crypto_here";

module.exports = {
    port,
    db: MONGODB_URI,
    cookieSecret: COOKIE_SECRET,
    cryptoKey: CRYPTO_KEY,
    cryptoAlgo: "aes256",
    hostName: "localhost",
    environmentalScripts: []
};