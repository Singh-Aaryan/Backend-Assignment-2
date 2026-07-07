const students = require("../models/studentModel");

// READ

exports.getStudents = (req,res)=>{

    res.json(students);

};

// CREATE

exports.addStudent = (req,res)=>{

    students.push(req.body);

    res.json({
        message:"Student Added",
        students
    });

};

// UPDATE

exports.updateStudent = (req,res)=>{

    const index = req.params.index;

    students[index]=req.body;

    res.json({
        message:"Updated",
        students
    });

};

// DELETE

exports.deleteStudent=(req,res)=>{

    const index=req.params.index;

    students.splice(index,1);

    res.json({
        message:"Deleted",
        students
    });

};