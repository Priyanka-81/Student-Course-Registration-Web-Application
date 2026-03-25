const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

// 1. Login Logic
router.post('/login', async (req, res) => {
    try {
        let student = await Student.findOne({ enrollNo: req.body.enrollNo });
        if (!student) {
            student = new Student(req.body);
            await student.save();
        }
        res.json(student);
    } catch (err) { res.status(500).json({ error: "Login failed" }); }
});

// 2. Get Courses
router.get('/courses', async (req, res) => {
    const courses = await Course.find();
    res.json(courses);
});

// 3. Check Enrollment Status
router.get('/check-enrollment/:sId/:cId', async (req, res) => {
    const exists = await Enrollment.findOne({ studentId: req.params.sId, courseId: req.params.cId });
    res.json({ enrolled: !!exists });
});

// 4. Avail Course (POST)
router.post('/enroll', async (req, res) => {
    const { studentId, courseId } = req.body;
    const newEnroll = new Enrollment({ studentId, courseId });
    await newEnroll.save();
    await Course.findByIdAndUpdate(courseId, { $inc: { enrolledCount: 1 } });
    res.json({ success: true });
});

// 5. Unavail Course (DELETE)
router.delete('/unenroll', async (req, res) => {
    try {
        const { studentId, courseId } = req.body;
        const deleted = await Enrollment.findOneAndDelete({ studentId, courseId });
        if (deleted) {
            await Course.findByIdAndUpdate(courseId, { $inc: { enrolledCount: -1 } });
            res.json({ success: true });
        } else {
            res.status(404).json({ message: "Not found" });
        }
    } catch (err) { res.status(500).json({ error: "Delete failed" }); }
});

// Update Student Profile (The 'U' in CRUD)
router.put('/update-profile', async (req, res) => {
    try {
        const { studentId, newName } = req.body;
        const updatedStudent = await Student.findByIdAndUpdate(
            studentId, 
            { name: newName }, 
            { new: true }
        );
        res.json(updatedStudent);
    } catch (err) {
        res.status(500).json({ error: "Update failed" });
    }
});

module.exports = router;