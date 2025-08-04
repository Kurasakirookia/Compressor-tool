// cache.js
const NodeCache = require("node-cache");
const imageCache = new NodeCache({ stdTTL: 60 * 60 }); // 1 hour TTL
module.exports = imageCache;
