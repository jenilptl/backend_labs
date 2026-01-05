const express = require('express')
const Book = require('../models/Book.model')

const BookRouter = express.Router()
BookRouter.use(express.json())

BookRouter.get("/", async (req, res) => {
    try {
        const book = await Book.find()
        res.json({ message: "book fetched", book })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

BookRouter.get("/bycode/:id", async (req, res) => {
    try {
        const book = await Book.findOne({ Bookid: req.params.id })

        if (!book) {
            return res.status(404).json({ message: "book not found" })
        }

        res.json({ message: "book fetched", book })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

BookRouter.post("/register", async (req, res) => {
    try {
        const { Bookid, BookTitle, BookAuthor, BookType, BookPrice } = req.body

        const book = await Book.create({
            Bookid,
            BookTitle,
            BookAuthor,
            BookType,
            BookPrice
        })

        res.status(201).json({ message: "book created", book })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

BookRouter.patch("/update/:id", async (req, res) => {
    try {
        const book = await Book.findOneAndUpdate(
            { Bookid: req.params.id },
            { $set: req.body },
            { new: true }
        )

        if (!book) {
            return res.status(404).json({ message: "book not found" })
        }

        res.json({ message: "book updated", book })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

BookRouter.delete("/delete/:id", async (req, res) => {
    try {
        const book = await Book.findOneAndDelete({ Bookid: req.params.id })

        if (!book) {
            return res.status(404).json({ message: "book not found" })
        }

        res.json({ message: "book deleted successfully", book })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

module.exports = BookRouter
