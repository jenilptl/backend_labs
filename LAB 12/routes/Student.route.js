const express = require('express')
const Stu = require('../models/Student.model')

const StuRouter = express.Router()
StuRouter.use(express.json())

StuRouter.get("/", async (req, res) => {
    try {
        const student = await Stu.find()
        res.json({ message: "student fetched", student })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

StuRouter.get("/bycode/:id", async (req, res) => {
    try {
        const student = await Stu.findOne({ Stuid: req.params.id })

        if (!student) {
            return res.status(404).json({ message: "student not found" })
        }

        res.json({ message: "student fetched", student })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

StuRouter.post("/register", async (req, res) => {
    try {
        const { Stuid, Stuname, StuPass, StuEmail } = req.body

        const student = await Stu.create({
            Stuid,
            Stuname,
            StuPass,
            StuEmail
        })

        res.status(201).json({ message: "student created", student })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

StuRouter.patch("/update/:id", async (req, res) => {
    try {
        const student = await Stu.findOneAndUpdate(
            { Stuid: req.params.id },
            { $set: req.body },
            { new: true }
        )

        if (!student) {
            return res.status(404).json({ message: "student not found" })
        }

        res.json({ message: "student updated", student })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

StuRouter.delete("/delete/:id", async (req, res) => {
    try {
        const student = await Stu.findOneAndDelete({ Stuid: req.params.id })

        if (!student) {
            return res.status(404).json({ message: "student not found" })
        }

        res.json({ message: "student deleted successfully", student })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

module.exports = StuRouter
