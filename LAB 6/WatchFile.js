const fs = require('fs');

console.log("Watching file...");

fs.watch('watchme.txt', () => {
    console.log("File Changed");
});
