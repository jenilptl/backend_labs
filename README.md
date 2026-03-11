# 🚀 Backend Labs - College Study Repository

Welcome to the **Backend Labs** repository! This project is a comprehensive collection of backend development exercises and projects, built from scratch as part of my Semester 4 Backend course at college.

👤 **Author:** [jenilptl](https://github.com/jenilptl)  
📂 **Repo Name:** `backend_labs`

---

## 🛠️ Technologies Used

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (via Mongoose)
- **Utilities:** Path, OS, Child Process, File System (fs), Events, URL modules

---

## 📁 Repository Structure

Each lab focus on a specific aspect of backend development:

- **[LAB 4](./LAB%204/)**: Node.js core modules (`path` & `os`).
- **[LAB 5](./LAB%205/)**: Child processes, URL parsing, and EventEmitters.
- **[LAB 6](./LAB%206/)**: File System operations (Read, Write, Append, Delete, Watch, etc.).
- **[LAB 7](./LAB%207/)**: Basic HTTP server creation.
- **[LAB 8](./LAB%208/)**: Express.js fundamentals, routing, and serving static HTML pages.
- **[LAB 12](./LAB%2012/)**: Advanced Library Management System with Express and MongoDB (CRUD for Books, Librarians, Students, and Transactions).

---

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/jenilptl/backend_labs.git
   cd backend_labs
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Setup:**
   Create a `.env` file in the root or specific lab directories (like LAB 12) with your configuration:
   ```env
   PORT=3000
   mongourl=your_mongodb_connection_string
   ```

4. **Run a lab:**
   ```bash
   node "LAB 4/index.js"
   # or
   node "LAB 12/index.js"
   ```

---

## ✨ Features

- **Standardized Structure:** All main files are named `index.js` for consistency.
- **Comprehensive CRUD:** Full-featured library management in Lab 12.
- **FS Mastery:** Deep dive into Node.js file system capabilities in Lab 6.
- **Clean Code:** Standardized naming conventions and organized folder structure.

---

Happy Coding! 💻
