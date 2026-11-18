const express = require("express");
const router = express.Router();
const st = require('../Controller/studentlist');
const th = require('../Controller/teacherlist');
const cd = require('../Controller/courselist');
router.get("/getstudent", st.getstudentdata);
router.post("/insertstudent", st.insertstudentdata);
router.put("/updatestudent", st.updatestudentdata);
router.delete("/deletestudent/:name", st.deletestudentdata);
router.get("/getteacher", th.getteacherdata);
router.post("/insertteacher", th.insertteacherdata);
router.put("/updateteacher", th.updateteacherdata);
router.delete("/deleteteacher/:name", th.deleteteacherdata);
router.get("/getcourse", cd.getcoursedata);
router.post("/insertcourse", cd.insertcoursedata);
router.put("/updatecourse", cd.updatecoursedata);
router.delete("/deletecourse/:id", cd.deletecoursedata);

module.exports = router;
