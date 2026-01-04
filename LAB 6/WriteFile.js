const fs = require('fs');

fs.writeFile('output.txt', 'Hello from Node.js', (err) => {
    if (err) {
        console.log("Error:", err.message);
    } else {
        console.log("File written successfully");
    }
});
