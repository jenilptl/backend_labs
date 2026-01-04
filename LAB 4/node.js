// ===============================
// Node.js Path & OS Module Program
// ===============================

const path = require("path");
const os = require("os");

// ------------------------------------------------
// 1.
// Write a Node.js program that prints the directory
// name, file name, file extension, and full path
// of the code file
// ------------------------------------------------
console.log("Q1:");
console.log("Directory Name:", path.dirname(__filename));
console.log("File Name:", path.basename(__filename));
console.log("File Extension:", path.extname(__filename));
console.log("Full Path:", __filename);
console.log("----------------------------------");


// ------------------------------------------------
// 2.
// Create a program that joins "users", "arjun",
// "documents", "project" into a single path
// using path.join()
// ------------------------------------------------
console.log("Q2:");
const joinedPath = path.join("users", "arjun", "documents", "project");
console.log("Joined Path:", joinedPath);
console.log("----------------------------------");


// ------------------------------------------------
// 3.
// Write a program to fix the path
// "//folder//subfolder////file.txt"
// using path.normalize()
// ------------------------------------------------
console.log("Q3:");
const messyPath = "//folder//subfolder////file.txt";
const normalizedPath = path.normalize(messyPath);
console.log("Normalized Path:", normalizedPath);
console.log("----------------------------------");


// ------------------------------------------------
// 4.
// Write a program that checks whether the given
// path is absolute or relative
// ------------------------------------------------
console.log("Q4:");
console.log("Is Absolute Path:", path.isAbsolute(messyPath));
console.log("----------------------------------");


// ------------------------------------------------
// 5.
// Write a Node.js program that uses path.resolve()
// to convert "folder", "subfolder", "app.js"
// into an absolute path
// ------------------------------------------------
console.log("Q5:");
const resolvedPath = path.resolve("folder", "subfolder", "app.js");
console.log("Resolved Absolute Path:", resolvedPath);
console.log("----------------------------------");


// ------------------------------------------------
// 6.
// Write a program that prints:
// • Operating system name
// • Release version
// • Platform
// • Architecture
// ------------------------------------------------
console.log("Q6:");
console.log("OS Name:", os.type());
console.log("Release Version:", os.release());
console.log("Platform:", os.platform());
console.log("Architecture:", os.arch());
console.log("----------------------------------");


// ------------------------------------------------
// 7.
// Write a program that prints the total memory
// and free memory in GB
// ------------------------------------------------
console.log("Q7:");
const totalMemGB = (os.totalmem() / 1024 / 1024 / 1024).toFixed(2);
const freeMemGB = (os.freemem() / 1024 / 1024 / 1024).toFixed(2);
console.log("Total Memory (GB):", totalMemGB);
console.log("Free Memory (GB):", freeMemGB);
console.log("----------------------------------");


// ------------------------------------------------
// 8.
// Write a Node.js program that prints details
// about the currently logged-in user
// ------------------------------------------------
console.log("Q8:");
const user = os.userInfo();
console.log("Username:", user.username);
console.log("Home Directory:", user.homedir);
console.log("Shell:", user.shell);
console.log("----------------------------------");


// ------------------------------------------------
// 9.
// Write a program that prints how long the system
// has been running (uptime) in seconds and hours
// ------------------------------------------------
console.log("Q9:");
const uptimeSeconds = os.uptime();
const uptimeHours = (uptimeSeconds / 3600).toFixed(2);
console.log("Uptime (seconds):", uptimeSeconds);
console.log("Uptime (hours):", uptimeHours);
console.log("----------------------------------");


// ------------------------------------------------
// 10.
// Write a Node.js program that prints:
// • Number of CPU cores
// • Model name of each core
// • Network interface details
// ------------------------------------------------
console.log("Q10:");

// CPU details
const cpus = os.cpus();
console.log("Number of CPU Cores:", cpus.length);
cpus.forEach((cpu, index) => {
    console.log(`Core ${index + 1} Model:`, cpu.model);
});

// Network details
const networkInterfaces = os.networkInterfaces();
console.log("Network Interfaces:", networkInterfaces);
console.log("----------------------------------");
