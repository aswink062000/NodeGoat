const port = process.env.PORT || 4000;
let db = process.env.MONGODB_URI || process.env.MONGODB_URI_dev;
const cookieSecret = process.env.SESSION_COOKIE_SECRET_KEY || process.env.SESSION_COOKIE_SECRET_KEY_DEV;
const cryptoKey = process.env.CRYPTO_KEY || process.env.CRYPTO_KEY_DEV;
const cryptoAlgo = process.env.CRYPTO_ALGO || "aes256";
const hostName = process.env.HOST_NAME || "localhost";

module.exports = {
    port,
    db,
    cookieSecret,
    cryptoKey,
    cryptoAlgo,
    hostName,
    environmentalScripts: []
};