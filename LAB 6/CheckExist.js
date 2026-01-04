const fs = require('fs');

const exists = fs.existsSync('config.json');
console.log("config.json exists:", exists);
