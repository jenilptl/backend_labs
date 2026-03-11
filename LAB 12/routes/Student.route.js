const express = require('express')
const Stu = require('../models/student.model')

const StuRouter = express.Router()
StuRouter.use(express.json())

StuRouter.get("/", async (req, res) => {
  try {
    const students = await Stu.find()
    res.json({ message: "student fetched", students })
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
      req.body,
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

StuRouter.get('/search', async (req, res) => {
  try {
    let { search, page = 1, limit = 5 } = req.query;

    const skip = (page - 1) * limit;

    let filter = {}
    if (search) {
      filter = {
        $or: [
          { Stuname: { $regex: search, $options: "i" } },
          { StuEmail: { $regex: search, $options: "i" } }
        ]
      }
    }
    const total = await Stu.countDocuments(filter);
    const student = await Stu.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 });

    res.status(200).json({
      message: "Users fetched",
      total,
      page,
      limit,
      student
    })
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
})

module.exports = StuRouter
