const express=require("express");

const router=express.Router();

const studentController=require("../controllers/studentController");

router.get("/",studentController.getStudents);

router.post("/",studentController.addStudent);

router.put("/:index",studentController.updateStudent);

router.delete("/:index",studentController.deleteStudent);

module.exports=router;