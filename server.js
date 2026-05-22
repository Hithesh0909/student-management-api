const express = require("express");

const app = express();

const PORT = 3000;

/* Middleware */

app.use(express.json());

/* Custom Middleware */

app.use((req, res, next) => {

    console.log(`Request Method: ${req.method}`);

    next();
});

/* Student Data */

let students = [
    {
        id: 1,
        name: "Hithesh",
        course: "MERN Stack"
    }
];

/* GET API */

app.get("/students", (req, res) => {

    res.json(students);
});

/* POST API */

app.post("/students", (req, res) => {

    const newStudent = {

        id: students.length + 1,

        name: req.body.name,

        course: req.body.course
    };

    students.push(newStudent);

    res.json({
        message: "Student Added Successfully",
        student: newStudent
    });
});

/* PUT API */

app.put("/students/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {

        return res.status(404).json({
            message: "Student Not Found"
        });
    }

    student.name = req.body.name || student.name;

    student.course = req.body.course || student.course;

    res.json({
        message: "Student Updated Successfully",
        student
    });
});

/* DELETE API */

app.delete("/students/:id", (req, res) => {

    const id = parseInt(req.params.id);

    students = students.filter(s => s.id !== id);

    res.json({
        message: "Student Deleted Successfully"
    });
});

/* Server */

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);
});