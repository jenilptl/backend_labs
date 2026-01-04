const fs = require('fs');

console.log("start...");

fs.readFile('data.txt', 'utf8', (err, data) => {
    if (err) {
        console.log("Error:", err.message);
    } else {
        console.log("File Content:", data);
    }
});

console.log("end");
