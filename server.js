const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const apiRoutes = require('./routes/api');
const Course = require('./models/Course');

const app = express();

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Database Connection
mongoose.connect('mongodb://127.0.0.1:27017/student_db')
    .then(() => {
        console.log('Connected to DB ');
        seedCourses(); 
    })
    .catch(err => console.error('MongoDB Connection Error:', err));

// Routes - CRITICAL: This must match your fetch calls
app.use('/api', apiRoutes);

// Seed Data Function
async function seedCourses() {
    try {
        const count = await Course.countDocuments();
        if (count === 0) {
            await Course.insertMany([
                { title: "AI & Robotics ", description: "Future of automation.", enrolledCount: 0 },
                { title: "Cloud Computing ", description: "AWS and Azure essentials.", enrolledCount: 0 },
                { title: "Web Technologies ", description: "Full stack development.", enrolledCount: 0 }
            ]);
            console.log("Database seeded with courses! ");
        }
    } catch (err) { console.log("Seeding error:", err); }
}

const PORT = 3000;
app.listen(PORT, () => console.log(`Server dancing on http://localhost:${PORT} `));