# Student Course Registration System 

A full-stack web application designed for colleges to manage student enrollments. This project features a responsive "Girly Pink" aesthetic and a robust backend built with Node.js, Express, and MongoDB, supporting full CRUD functionality.

## Features
- **Student Authentication:** Simple login using Name, Enrollment Number, and Email.
- **Persistent Profile:** User profile displayed in the top-right corner upon login.
- **Course Management:** View a dynamic list of available courses with real-time enrollment counts.
- **Interactive Enrollment (CRUD):** - **Create:** Avail a new course.
  - **Read:** View all available courses and their details.
  - **Delete:** Unavail (unenroll) from a course with a single click.
- **Form Validation:** Client-side validation using JavaScript and the DOM API.

## Technical Stack
- **Frontend:** HTML5, CSS3 (Flexbox/Transitions), Vanilla JavaScript (DOM API).
- **Backend:** Node.js, Express.js.
- **Database:** MongoDB (Mongoose ODM).
- **Data Exchange:** Fetch API using JSON format.
- **Version Control:** Git & GitHub.

##  Project Structure
```text
student-reg-app/
├── models/           # Mongoose Schemas (Student, Course, Enrollment)
├── public/           # Frontend Assets (HTML, CSS, JS)
├── routes/           # Express API Routing
├── server.js         # Entry point & Database Configuration
├── .gitignore        # Git ignore rules
└── package.json      # Project dependencies
```

## Prerequisites
- Node.js (v14+)
- MongoDB Community Server running locally on port 27017.

I## Installation & Run
Clone the repository: git clone https://github.com/Priyanka-81/Student-Course-Registration-Web-Application.git

## Install dependencies
npm install

## Start the server 
node server.js

## Access the Application
Open your browser and navigate to http://localhost:3000

## Development & Debugging
- Browser DevTools: Used for monitoring Network Fetch requests and console logging.
- MongoDB Compass: Used to verify data persistence in the student_db collections.
- VS Code: Primary IDE used for development and maintenance.

## Developer: Priyanka
## Project Date: 25th March 2026
