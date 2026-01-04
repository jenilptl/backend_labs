const fs = require('fs');

fs.mkdir('my-data', (err) => {
    if (err) {
        if (err.code === 'EEXIST') {
            console.log("Folder already exists");
        } else {
            console.log("Error:", err.message);
        }
    } else {
        console.log("Folder created successfully");
    }
});
