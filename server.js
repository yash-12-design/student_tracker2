const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static("public"));

let students = [];

// ===== GET ALL STUDENTS =====
app.get("/students", (req, res) => {
    res.json(students);
});

// ===== ADD STUDENT =====
app.post("/students", (req, res) => {
    const student = {
        id: Date.now(),
        name: req.body.name,
        attendance: [],
        studyHours: 0
    };

    students.push(student);
    res.json(student);
});

// ===== MARK ATTENDANCE =====
app.put("/students/:id/attendance", (req, res) => {
    const student = students.find(s => s.id == req.params.id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    const record = {
        date: req.body.date,
        subject: req.body.subject,
        status: req.body.status
    };

    student.attendance.push(record);

    res.json(student);
});

// ===== ADD STUDY HOURS =====
app.put("/students/:id/study", (req, res) => {
    const student = students.find(s => s.id == req.params.id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    student.studyHours += Number(req.body.hours);

    res.json(student);
});

// ===== DELETE STUDENT =====
app.delete("/students/:id", (req, res) => {
    students = students.filter(s => s.id != req.params.id);
    res.json({ message: "Student deleted" });
});

// ===== SERVE ROOT (VERY IMPORTANT FOR VERCEL) =====
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// ===== HYBRID SETUP =====
const PORT = process.env.PORT || 3000;

// Run locally only
if (process.env.NODE_ENV !== "production") {
    app.listen(PORT, () => {
        console.log(`Server running locally on port ${PORT}`);
    });
}

// Export for Vercel
module.exports = app;