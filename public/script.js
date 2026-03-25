let currentUser = null;

// Combined Login & Validation Handler
document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // 1. Get values using DOM API
    const name = document.getElementById('name').value;
    const enrollNo = document.getElementById('enrollNo').value;
    const email = document.getElementById('email').value;

    // 2. DOM API Form Validation (Requirement Check!)
    if (name.trim().length < 3) {
        alert("Please enter a valid name (at least 3 characters) ");
        return;
    }
    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address ");
        return;
    }
    if (enrollNo.trim() === "") {
        alert("Enrollment Number is required ");
        return;
    }

    const payload = { name, enrollNo, email };

    try {
        // 3. Exchange data with Backend via Fetch API
        const res = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!res.ok) throw new Error("Login failed");

        currentUser = await res.json();
        
        // 4. Dynamic Content Update (DOM Manipulation)
        document.getElementById('loginSection').style.display = 'none';
        document.getElementById('userProfile').style.display = 'block';
        document.getElementById('userNameDisplay').innerText = currentUser.name;
        document.getElementById('courseSection').style.display = 'block';
        
        loadCourses();
    } catch (err) {
        alert("Server error! Please check if node server.js is running. ");
    }
});

// Load and render courses with Status Check
async function loadCourses() {
    const res = await fetch('/api/courses');
    const courses = await res.json();
    const container = document.getElementById('courseContainer');
    
    // Clear dynamic content
    container.innerHTML = '';

    for (const course of courses) {
        // Check database for existing enrollment
        const check = await fetch(`/api/check-enrollment/${currentUser._id}/${course._id}`);
        const { enrolled } = await check.json();
        
        const card = document.createElement('div');
        card.className = 'course-card';
        
        // Conditional Button Rendering
        const buttonHTML = enrolled 
            ? `<button class="availed" onclick="unenroll('${course._id}')">Availed </button>` 
            : `<button onclick="enroll('${course._id}')">Avail </button>`;

        card.innerHTML = `
            <div class="course-info">
                <strong>${course.title}</strong>
                <p style="margin:5px 0; color:#666">Enrolled: ${course.enrolledCount} students</p>
            </div>
            ${buttonHTML}
        `;
        container.appendChild(card);
    }
}

// Avail Function (POST)
async function enroll(courseId) {
    const res = await fetch('/api/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId: currentUser._id, courseId })
    });
    
    if (res.ok) {
        loadCourses(); // Refresh to show "Availed"
    }
}

// Unavail Function (DELETE)
async function unenroll(courseId) {
    // Basic user interaction confirmation
    if (!confirm("Do you want to unavail this course? ")) return;

    const res = await fetch('/api/unenroll', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId: currentUser._id, courseId })
    });
    
    if (res.ok) {
        loadCourses(); // Refresh to show "Avail"
    }
}