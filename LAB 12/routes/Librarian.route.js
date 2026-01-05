const express = require('express');
const Librarian = require('../models/Librarian.model');

const LibRouter = express.Router();
LibRouter.use(express.json());

LibRouter.get("/", async (req, res) => {
    try {
        const librarian = await Librarian.find();
        res.json({ message: "Librarians fetched", librarian });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

LibRouter.get("/bycode/:id", async (req, res) => {
    try {
        const librarian = await Librarian.findOne({ id: req.params.id });

        if (!librarian) {
            return res.status(404).json({ message: "librarian not found" });
        }

        res.json({ message: "librarian fetched", librarian });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

LibRouter.post("/register", async (req, res) => {
    try {
        const { id, librarianName, librarianEmail, librarianPhone } = req.body;

        const librarian = await Librarian.create({
            id,
            librarianName,
            librarianEmail,
            librarianPhone
        });

        res.status(201).json({ message: "librarian created", librarian });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

LibRouter.patch("/update/:id", async (req, res) => {
    try {
        const librarian = await Librarian.findOneAndUpdate(
            { id: req.params.id },
            { $set: req.body },
            { new: true }
        );

        if (!librarian) {
            return res.status(404).json({ message: "librarian not found" });
        }

        res.json({ message: "librarian updated", librarian });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

LibRouter.delete("/delete/:id", async (req, res) => {
    try {
        const librarian = await Librarian.findOneAndDelete({ id: req.params.id });

        if (!librarian) {
            return res.status(404).json({ message: "librarian not found" });
        }

        res.json({ message: "librarian deleted successfully", librarian });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = LibRouter;
